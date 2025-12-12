const { Telegraf } = require('telegraf');

const bot = new Telegraf("8585481437:AAH5J18z5aE09vy7MzoCBzeh2ojW1bGrp1M");

console.log("Bot tipo menú iniciando...");


// MENÚ PRINCIPAL
function menuPrincipal() {
    return (
        "📋 *Menú principal*\n\n" +
        "1️⃣ Consulta de saldo\n" +
        "2️⃣ Servicios disponibles\n" +
        "3️⃣ Hablar con un asesor\n" +
        "4️⃣ Información de tu plan\n" +
        "5️⃣ Soporte técnico\n\n" +
        "Escribe el número de tu opción."
    );
}

// FUNCIÓN DE SALUDO
function enviarSaludo(ctx) {
    ctx.reply(
        "👋 Hola, ¿en qué puedo ayudarte hoy?\n\n" +
        menuPrincipal(),
        { parse_mode: "Markdown" }
    );
}

// /start → siempre saludará y enviará menú
bot.start((ctx) => enviarSaludo(ctx));

// MANEJO DE TEXTO
bot.on("text", (ctx) => {
    const msg = ctx.message.text.toLowerCase().trim();
    console.log("Mensaje recibido:", msg);

    // --- SI ES UN SALUDO, ENVÍA SALUDO + MENÚ ---
    if (
        msg.includes("hola") ||
        msg.includes("buenas") ||
        msg.includes("hey") ||
        msg.includes("hi") ||
        msg.includes("saludos") ||
        msg.includes("qué tal") ||
        msg.includes("que tal")
    ) {
        return enviarSaludo(ctx);
    }

    // -------- OPCIONES DEL MENÚ --------
    switch (msg) {
        // 1️⃣ Consulta de saldo
        case "1":
            ctx.reply(
                "💰 *Consulta de saldo*\n\n" +
                "Tu saldo actual es: *$12.500 COP*\n" +
                "Próximo corte: *15 del mes*",
                { parse_mode: "Markdown" }
            );
            break;

        // 2️⃣ Servicios
        case "2":
            ctx.reply(
                "🛠 *Servicios disponibles*\n\n" +
                "1️⃣ Internet\n" +
                "2️⃣ Minutos y llamadas\n" +
                "3️⃣ Paquetes de datos\n" +
                "4️⃣ Línea adicional\n\n" +
                "Escribe el número del servicio."
            );
            break;

        // 3️⃣ Asesor
        case "3":
            ctx.reply(
                "👨‍💼 *Conectándote con un asesor humano...*\n" +
                "⌛ Tiempo estimado: 2–5 minutos."
            );
            break;

        // 4️⃣ Info de plan
        case "4":
            ctx.reply(
                "📄 *Información de tu plan*\n\n" +
                "Plan: *Ilimitado 20GB*\n" +
                "Costo mensual: *$28.900 COP*\n" +
                "Beneficios: WhatsApp ilimitado, minutos ilimitados.",
                { parse_mode: "Markdown" }
            );
            break;

        // 5️⃣ Soporte técnico
        case "5":
            ctx.reply(
                "🔧 *Soporte técnico*\n\n" +
                "1️⃣ Problemas con llamadas\n" +
                "2️⃣ Problemas con datos\n" +
                "3️⃣ Problemas con señal"
            );
            break;

        // --- Submenú Servicios ---
        case "2.1":
            ctx.reply("🌐 Internet activo. 20GB disponibles. Velocidad 10 Mbps.");
            break;

        case "2.2":
            ctx.reply("📞 Minutos ilimitados a todo operador.");
            break;

        case "2.3":
            ctx.reply("📦 Paquetes: 1GB = $3.000 | 5GB = $10.000");
            break;

        case "2.4":git log
            ctx.reply("📲 Línea adicional por $15.000 mensuales.");
            break;

        // --- Submenú Soporte ---
        case "5.1":
            ctx.reply("📞 Revisa señal y saldo para llamadas.");
            break;

        case "5.2":
            ctx.reply("📱 Reinicia los datos móviles para mejorar conexión.");
            break;

        case "5.3":
            ctx.reply("📡 Puede haber fallas de señal en tu zona.");
            break;

        // ⛔ Cualquier otra cosa → reenvía el menú con saludo suave
        default:
            ctx.reply(
                "No entendí tu mensaje 😅\n\n" +
                "Aquí tienes el menú nuevamente:\n\n" +
                menuPrincipal(),
                { parse_mode: "Markdown" }
            );
            break;
    }
});

// Lanzar bot
bot.launch();
console.log("Bot corriendo con saludos ✔️");
