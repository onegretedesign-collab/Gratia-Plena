import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes
  app.post("/api/consultoria", async (req, res) => {
    const { nome, empresa, email, contato, cidade, nicho, objetivos, necessidades } = req.body;

    const recipient = process.env.CONTACT_EMAIL || "onegretedesign@gmail.com";

    // Setup transporter
    // Note: For Gmail, you need an "App Password" if 2FA is enabled.
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: recipient,
      subject: `Nova Solicitação de Consultoria: ${empresa}`,
      text: `
        Nova solicitação recebida através do site Gratia Plena.

        DADOS DO CLIENTE:
        Nome: ${nome}
        Empresa: ${empresa}
        E-mail: ${email}
        WhatsApp/Contato: ${contato}
        Cidade/Estado: ${cidade}
        Nicho: ${nicho}

        OBJETIVOS:
        ${objetivos}

        NECESSIDADES:
        ${necessidades}
      `,
    };

    try {
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_USER === "seu-email@gmail.com") {
        console.warn("EMAIL_USER ou EMAIL_PASS não configurados corretamente no menu Settings. Apenas logando os dados para demonstração.");
        console.log("DADOS DA SOLICITAÇÃO (MODO DEMO):", req.body);
        // Retornamos 200 para permitir que o usuário veja a tela de sucesso no preview
        return res.status(200).json({ 
          status: "ok", 
          demo: true,
          message: "Modo de demonstração: os dados foram logados no console do servidor. Configure EMAIL_USER e EMAIL_PASS no menu Settings para envio real." 
        });
      }

      await transporter.sendMail(mailOptions);
      res.status(200).json({ status: "ok" });
    } catch (error: any) {
      console.error("Erro detalhado ao enviar e-mail:", error);
      
      let errorMessage = "Falha ao enviar e-mail";
      if (error.message && error.message.includes("Invalid login")) {
        errorMessage = "Erro de Autenticação: O e-mail ou a senha de app estão incorretos. Verifique se você está usando uma 'Senha de App' do Gmail.";
      }

      res.status(500).json({ 
        error: errorMessage,
        details: error.message 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
