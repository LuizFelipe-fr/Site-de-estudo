import { Hono } from "hono";
import { basicAuth } from "hono/basic-auth";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import { z } from "zod";

type Env = { DB: D1Database; LIMITE: RateLimit; PAINEL_SENHA: string };
type Linha = { nome: string; evento: string; pagina: string; acertos: number | null; total: number | null; criado_em: number };

const PAGINAS: Record<string, string> = {
  index: "Página inicial",
  simulado: "Simulado",
  "simulado-rapido": "Simulado Rápido",
  "modo-estudo": "Modo Estudo",
  "modo-insano": "Modo Insano",
  "provas-anteriores": "Provas Anteriores",
};

const Acesso = z.object({
  nome: z.string().trim().min(1).max(30),
  evento: z.enum(["abriu", "terminou"]),
  pagina: z.string().refine((p) => Object.hasOwn(PAGINAS, p)),
  acertos: z.number().int().min(0).max(500).optional(),
  total: z.number().int().min(1).max(500).optional(),
});

const app = new Hono<{ Bindings: Env }>();

app.use("/acesso", cors({ origin: ["https://luizfelipe-fr.github.io", "http://localhost:5500"], allowMethods: ["POST"] }));

app.post("/acesso", bodyLimit({ maxSize: 1024 }), async (c) => {
  const { success } = await c.env.LIMITE.limit({ key: c.req.header("cf-connecting-ip") ?? "local" });
  if (!success) return c.json({ erro: "muitos acessos" }, 429);
  const r = Acesso.safeParse(await c.req.json().catch(() => null));
  if (!r.success) return c.json({ erro: "dados inválidos" }, 400);
  const a = r.data;
  await c.env.DB.prepare("INSERT INTO acessos (nome, evento, pagina, acertos, total, criado_em) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(a.nome, a.evento, a.pagina, a.acertos ?? null, a.total ?? null, Date.now())
    .run();
  return c.json({ ok: true }, 201);
});

app.use("/painel", (c, next) => {
  if (!c.env.PAINEL_SENHA) return Promise.resolve(c.text("Painel sem senha configurada", 503));
  return basicAuth({ username: "luiz", password: c.env.PAINEL_SENHA })(c, next);
});

app.get("/painel", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT nome, evento, pagina, acertos, total, criado_em FROM acessos ORDER BY id DESC LIMIT 1000").all<Linha>();
  const quando = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "medium" });
  const pessoas = new Set(results.map((l) => l.nome.toLowerCase())).size;
  const simulados = results.filter((l) => l.evento === "terminou").length;
  c.header("Cache-Control", "no-store");
  return c.html(
    <html lang="pt-BR">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Registro de acessos</title>
        <style>{`body{font:16px/1.5 system-ui,sans-serif;max-width:900px;margin:40px auto;padding:0 20px;color:#16181d}
h1{font-size:26px;margin:0 0 4px}p{color:#555;margin:0 0 24px}table{width:100%;border-collapse:collapse}
th,td{text-align:left;padding:9px 12px 9px 0;border-bottom:1px solid #ddd}td{font-variant-numeric:tabular-nums}`}</style>
      </head>
      <body>
        <h1>Registro de acessos, Plataforma de Estudos</h1>
        <p>{pessoas} participantes (nomes diferentes), {simulados} atividades concluídas. Horário de Brasília.</p>
        <table>
          <thead><tr><th>Nome</th><th>Data e hora</th><th>Página</th><th>Ação</th><th>Acertos</th></tr></thead>
          <tbody>
            {results.map((l) => (
              <tr>
                <td>{l.nome}</td>
                <td>{quando.format(l.criado_em)}</td>
                <td>{PAGINAS[l.pagina] ?? l.pagina}</td>
                <td>{l.evento}</td>
                <td>{l.total ? `${l.acertos ?? 0} de ${l.total}` : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </body>
    </html>,
  );
});

export default {
  fetch: app.fetch,
  // Cumpre o aviso dado ao participante: nada fica guardado além de 90 dias.
  async scheduled(_e: ScheduledController, env: Env) {
    await env.DB.prepare("DELETE FROM acessos WHERE criado_em < ?").bind(Date.now() - 90 * 86_400_000).run();
  },
};
