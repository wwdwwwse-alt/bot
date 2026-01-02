const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  ButtonBuilder,
  ButtonStyle,
  SlashCommandBuilder,
  REST,
  Routes
} = require("discord.js");

const config = require("./config.json");
const { text } = require("express");

/* ===============================
   CLIENT
================================ */
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

/* ===============================
   READY + SLASH
================================ */
client.once("ready", async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const commands = [
    new SlashCommandBuilder()
      .setName("rules")
      .setDescription("📜 إرسال بانل القوانين")
  ];

  const rest = new REST({ version: "10" }).setToken(config.token);

  await rest.put(
    Routes.applicationGuildCommands(config.clientId, config.guildId),
    { body: commands }
  );

  console.log("✅ Slash command /rules registered");
});

/* ===============================
   MAIN EMBED
================================ */
function mainEmbed() {
  return new EmbedBuilder()
    .setColor("#5865F2")
    .setTitle("Magic Rules <:rules1:1445497773452431402>")
    .setDescription(
      `**أهلاً بك في سيرفر Magic  <:202512025:1445494942893080769>**

*** يرجى الالتزام بالقوانين لتجنب العقوبات ***

**العقوبات حسب كل مخالفه منها قد يكون :**

• **تحذير**  <a:KinGsLaW:1445481312042352741>

• **ميوت**  <a:KinGsLaW:1445481312042352741>

• **كيك**  <a:KinGsLaW:1445481312042352741>

• **بان**  <a:KinGsLaW:1445481312042352741>


*اختر نوع القوانين من القائمة*  <a:FG0:1445481479181304041>`
    )
    .setFooter({ text: "Magic Server  •  Rules Server" })
    .setTimestamp();
}

/* ===============================
   SELECT MENU
================================ */
function selectMenu() {
  return new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId("rules_select")
      .setPlaceholder("📂 اختر نوع القوانين")
      .addOptions([
        { label: "قوانين السيرفر", value: "server", emoji: "<:rules1:1445497773452431402>" },
        { label: "قوانين البائعين", value: "seller", emoji: "<a:KinGsLaW:1445497383650857182>" },
        { label: "قوانين الإدارة", value: "admin", emoji: "<a:ff:1456676549360226305>" },
        { label: "قوانين المصممين", value: "designer", emoji: "<:veracity:1445474364614115398>" },
        { label: "قوانين المبرمجين", value: "developer", emoji: "<a:A5_:1445774782636494981>" }
      ])
  );
}

/* ===============================
   RESET BUTTON
================================ */
function resetButton() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("reset")
      .setLabel("🔄 Reset")
      .setStyle(ButtonStyle.Secondary)
  );
}

/* ===============================
   DM BUTTONS
================================ */
function dmButtons() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel("Magic Store")
      .setStyle(ButtonStyle.Link)
      .setURL("https://discord.gg/p2yuFXa8"),

    new ButtonBuilder()
      .setLabel("Magic Website")
      .setStyle(ButtonStyle.Link)
      .setURL("https://mgh44442-hub.github.io/dd/")
  );
}

/* ===============================
   LONG DM CONTENT
================================ */
function rulesContent(type) {
  const contents = {
    server: {
      title: "قوانين السيرفر <:rules1:1445497773452431402>",
      color: "Green",
      text: `
━━━━━━━━━━━━━━━━━━━━
 **قوانين السيرفر العامة** <a:FG0:1445481479181304041>
━━━━━━━━━━━━━━━━━━━━


• *ممنوع السب أو الإهانة بجميع أشكالها*  <a:KinGsLaW:1445497383650857182>

• *ممنوع السبام أو الإزعاج في الشات*  <a:KinGsLaW:1445497383650857182>

• *احترام جميع الأعضاء والإدارة*  <a:KinGsLaW:1445497383650857182>

• *ممنوع نشر روابط بدون إذن*  <a:KinGsLaW:1445497383650857182>

• *ممنوع المحتوى المخالف*  <a:KinGsLaW:1445497383650857182>

• *الالتزام بقوانين الديسكورد امر اجباري عليك*  <a:KinGsLaW:1445497383650857182>


━━━━━━━━━━━━━━━━━━━━
 **العقوبات** <a:KinGsLaW:1445481312042352741>
━━━━━━━━━━━━━━━━━━━━


• *أول مرة : تحذير*  <a:047:1445481834346451286> 

• *ثاني مرة : ميوت*  <a:047:1445481834346451286> 

• *ثالث مرة : كيك*  <a:047:1445481834346451286> 

• *التكرار : بان دائم*  <a:047:1445481834346451286> 


━━━━━━━━━━━━━━━━━━━━
***التزامك بالقوانين يضمن بيئة محترمة للجميع*** <:067:1445482034905612289>  
━━━━━━━━━━━━━━━━━━━━
`
    },

    seller: {
      role: config.sellerRoleId,
      title: " قوانين البائعين <a:VipClient:1445841199113048107> ",
      color: "Gold",
      text: `
━━━━━━━━━━━━━━━━━━━━
 **قوانين البائعين** <a:VipClient:1445841199113048107> 
━━━━━━━━━━━━━━━━━━━━


• *يمنع من اي بائع طلب من اي عميل تحويل له الكريدت مباشرا الكريدت تكون ل حساب البنك فقط*  <a:KinGsLaW:1445497383650857182>

• *يمنع من اي بائع طلب من اي عميل التحدث معه علي الخاص التحدث في التكت فقط*  <a:KinGsLaW:1445497383650857182>

• *يتم تسليم البائع في نهايه اليوم نسبته الكامله*  <a:KinGsLaW:1445497383650857182>

• *يمنع استغلال الاسعار , الاسعار تكون مناسبه لاسعار السوق*  <a:KinGsLaW:1445497383650857182>

• *الالتزام بقوانين السيرفر امر اجباري عليك*  <a:KinGsLaW:1445497383650857182>

• *الالتزام بقوانين الديسكورد امر اجباري عليك*  <a:KinGsLaW:1445497383650857182>


━━━━━━━━━━━━━━━━━━━━
 **العقوبات** <a:KinGsLaW:1445481312042352741>
━━━━━━━━━━━━━━━━━━━━


• *أول مرة : تحذير*  <a:047:1445481834346451286> 

• *ثاني مرة : تحذير 2*  <a:047:1445481834346451286> 

• *ثالث مرة : ازاله الرتبه*  <a:047:1445481834346451286> 

• *التكرار : نصاب*  <a:047:1445481834346451286> 


━━━━━━━━━━━━━━━━━━━━
***التزامك بالقوانين يضمن بيئة محترمة للجميع*** <:067:1445482034905612289>  
━━━━━━━━━━━━━━━━━━━━
`
    },

    admin: {
      role: config.adminRoleId,
      title: "🛡️ قوانين الإدارة",
      color: "Red",
      text: `
قريبا
`
    },

    designer: {
      role: config.designerRoleId,
      title: "🎨 قوانين المصممين",
      color: "Purple",
      text: `
قريبا
`
    },

    developer: {
      role: config.developerRoleId,
      title: "💻 قوانين المبرمجين",
      color: "Blue",
      text: `
قريبا
`
    }
  };

  return contents[type];
}

/* ===============================
   INTERACTIONS
================================ */
client.on("interactionCreate", async interaction => {
  try {
    if (interaction.isChatInputCommand() && interaction.commandName === "rules") {
      await interaction.reply({
        embeds: [mainEmbed()],
        components: [selectMenu(), resetButton()]
      });
    }

    if (interaction.isStringSelectMenu()) {
      const member = interaction.member;
      const data = rulesContent(interaction.values[0]);

      if (data.role && !member.roles.cache.has(data.role)) {
        return interaction.reply({
          content: "ليس لديك ادني صلاحيه لرؤيه هذي القوانين <a:KinGsLaW:1445481312042352741>",
          ephemeral: true
        });
      }

      const embed = new EmbedBuilder()
        .setColor(data.color)
        .setTitle(data.title)
        .setDescription(data.text);

      await interaction.user.send({
        embeds: [embed],
        components: [dmButtons()]
      });

      await interaction.reply({
        content: " تم إرسال القوانين في الخاص <a:VipClient:1445841199113048107>",
        ephemeral: true
      });
    }

    if (interaction.isButton() && interaction.customId === "reset") {
      await interaction.update({
        embeds: [mainEmbed()],
        components: [selectMenu(), resetButton()]
      });
    }
  } catch (err) {
    console.error("Interaction Error:", err);
  }
});


/* ===============================
   WA COMMAND
================================ */

// Embed رسالة الوسيط
function waEmbed() {
  return new EmbedBuilder()
    .setColor("#00BFFF")
    .setTitle("اهلا بكم عملاء ماجيك استور <a:oufa:1445396778143711355>")
    .setDescription(`
**نحن نتضمن رايكم في عدم الثقه بنا اذا كانت اول معامله وهذا من حق العميل** <a:FG0:1445481479181304041>



**لذالك قررنا ايها العملاء الاعزاء بقبول وسيط من سيرفر واحد فقط** <a:thelife:1445474941729509581>

**ونحن اختارنا افضل سيرفر وساطه في الوقت الحالي وهو سطاء العرب** <:11:1456694179269705963>

**السيرفر عالمي جدا واغلب العرب يعرفوه**


**برجاء قبل اخذ وسيط قراءه تعليمات الخدمه الخاصه بالوساطه عن طريق روم :**
https://discord.com/channels/1445143033590054986/1449362892003475559


**يمكنك دخول سيرفر وسطاء العرب من الزر <:11:1456694179269705963> الموجود بالاسفل**



**نتمني لكم الخير دائما** <a:49:1445485648441118822>
`);
}

// زر دخول سيرفر الوسيط
function waButton() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel("𝓦𝓐")
      .setStyle(ButtonStyle.Link)
      .setEmoji("<:11:1456694179269705963>") // ضع الإيموجي الصحيح
      .setURL("https://discord.gg/wa") // ضع الرابط الصحيح
  );
}

// تعامل مع أمر /wa
client.on("interactionCreate", async interaction => {
  try {
    if (interaction.isChatInputCommand() && interaction.commandName === "wa") {
      await interaction.reply({
        embeds: [waEmbed()],
        components: [waButton()],
        ephemeral: false // الرسالة عامة في الشات
      });
    }
  } catch (err) {
    console.error("WA Command Error:", err);
  }
});

// تسجيل أمر /wa عند التشغيل
client.once("ready", async () => {
  const rest = new REST({ version: "10" }).setToken(config.token);

  const waCommand = new SlashCommandBuilder()
    .setName("wa")
    .setDescription("💠 إرسال بانل وسطاء العرب");

  await rest.put(
    Routes.applicationGuildCommands(config.clientId, config.guildId),
    { body: [waCommand] } // ضع هنا أوامر أخرى إذا أردت
  ).catch(console.error);
});


/* ===============================
   INSTRUCTIONS COMMAND - AUTO POST
================================ */

// روم تعليمات الخدمة
const instructionsChannelId = "1449362892003475559";

/* ---------- Embed التعليمات الرئيسي ---------- */
function instructionsEmbed() {
  return new EmbedBuilder()
    .setColor("#FFD700")
    .setTitle("تعليمات الخدمة - Magic Store <a:FG0:1445481479181304041>")
    .setDescription(`
**مرحبا بك في خدمات ماجيك استور** <:202512025:1445494942893080769> 


** نرحب بك جميعا في الاستور** <a:49:1445485648441118822>


**يجب عليك قبل اخذ اي معامله شراء من خادمنا قرائه قوانين الخدمه** <a:Wa_diamond:1445397062773641297>  

**نحن لا نتحمل اي مسؤليه اذا لم تقرا التعليمات** <a:KinGsLaW:1445481312042352741> 


*اختر نوع التعليمات من القائمة* <a:FG0:1445481479181304041> 
  `)
    .setFooter({ text: "Magic Store  •  تعليمات الخدمة" })
    .setTimestamp();
}

/* ---------- Select Menu ---------- */
function instructionsMenu() {
  return new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId("instructions_select")
      .setPlaceholder("📂 اختر نوع التعليمات")
      .addOptions([
        { label: "تعليمات شراء منتج", value: "product", emoji: "<:444:1445498790378475702>" },
        { label: "تعليمات شراء برمجة", value: "programming", emoji: "<:dd:1456726297089937600>" },
        { label: "تعليمات شراء تصميم", value: "design", emoji: "<:veracity:1445474364614115398>" },
        { label: "تعليمات أخذ وسيط", value: "mediator", emoji: "<a:KinGsLaW:1445497383650857182>" }
      ])
  );
}

/* ---------- زر Restart ---------- */
function instructionsRestartButton() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("instructions_restart")
      .setLabel("🔄 Restart")
      .setStyle(ButtonStyle.Secondary)
  );
}

/* ---------- أزرار روابط أسفل الرسالة ---------- */
function instructionsLinks() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel("Magic Store")
      .setStyle(ButtonStyle.Link)
      .setURL("https://discord.gg/p2yuFXa8"),

    new ButtonBuilder()
      .setLabel("Magic Website")
      .setStyle(ButtonStyle.Link)
      .setURL("https://mgh44442-hub.github.io/dd/")
  );
}

/* ---------- محتوى التعليمات ---------- */
function instructionsContent(type) {
  const contents = {
    product: {
      title: "🛒 تعليمات شراء منتج",
      color: "Blue",
      text: `
━━━━━━━━━━━━━━━━━━━━
 **تعليمات شراء منتج** <a:047:1445481834346451286>
━━━━━━━━━━━━━━━━━━━━


• *التحويل دائما يكون ل <@930157630960320542> ولا نحمل مسؤليه التحويل ل شخص اخر*  <a:thelife:1445474941729509581>

• *التحويل يكون في روم https://discord.com/channels/1445143033590054986/1455154191306850385 فقط ولا نحمل مسؤليه التحويل في مكان اخر *  <a:thelife:1445474941729509581>

• *يمنع مراسله البائع في خاصه جميع الحديث داخل التذكره*  <a:thelife:1445474941729509581>

• *السعر يحدد من البوت تلقائيا وليس من البائع*  <a:thelife:1445474941729509581>

• *اجباري عليك طلب الفاتوره لضمان حقكك في المستقبل*  <a:thelife:1445474941729509581>

• *مده تسليم الطلب يحددها البوت وليس البائع واذا تم نفاذ مده الاستلام ولم تستلم من حقكك طلب الاسترجاع*  <a:thelife:1445474941729509581>


━━━━━━━━━━━━━━━━━━━━
 **لماذا يجب قرائه التعليمات ؟** <a:KinGsLaW:1445481312042352741>
━━━━━━━━━━━━━━━━━━━━


• *لتجنب اي معامله احتيال قادمه من البائع*  <a:FG0:1445481479181304041>

• *لضمان حققك في المستقبل*  <a:FG0:1445481479181304041>

• *للخف من محاوله الاحتيال*  <a:FG0:1445481479181304041> 



• *يوجد تعليمات اخري تكون مع الاداره العليا فقط*  <a:VipClient:1445841199113048107>


━━━━━━━━━━━━━━━━━━━━
***التزامك بالتعليمات يضمن بيئة موثوقه للجميع*** <:067:1445482034905612289>  
━━━━━━━━━━━━━━━━━━━━
`
    },
    programming: {
      title: "تعليمات شراء برمجة <:dd:1456726297089937600>",
      color: "Blue",
      text: `
━━━━━━━━━━━━━━━━━━━━
 **تعليمات شراء برمجه** <:dd:1456726297089937600>
━━━━━━━━━━━━━━━━━━━━


• *التحويل دائما يكون ل <@930157630960320542> ولا نحمل مسؤليه التحويل ل شخص اخر*  <a:thelife:1445474941729509581>

• *التحويل يكون في روم https://discord.com/channels/1445143033590054986/1455154191306850385 فقط ولا نحمل مسؤليه التحويل في مكان اخر *  <a:thelife:1445474941729509581>

• *يمنع مراسله المبرمج في خاصه جميع الحديث داخل التذكره*  <a:thelife:1445474941729509581>

• *السعر يحدد من البوت تلقائيا وليس من المبرمج*  <a:thelife:1445474941729509581>

• *اجباري عليك طلب الفاتوره لضمان حقكك في المستقبل*  <a:thelife:1445474941729509581>

• *مده تسليم الطلب يحددها البوت وليس البائع واذا تم نفاذ مده الاستلام ولم تستلم من حقكك طلب الاسترجاع*  <a:thelife:1445474941729509581>


━━━━━━━━━━━━━━━━━━━━
 **لماذا يجب قرائه التعليمات ؟** <a:KinGsLaW:1445481312042352741>
━━━━━━━━━━━━━━━━━━━━


• *لتجنب اي معامله احتيال قادمه من البائع*  <a:FG0:1445481479181304041>

• *لضمان حققك في المستقبل*  <a:FG0:1445481479181304041>

• *للخف من محاوله الاحتيال*  <a:FG0:1445481479181304041> 



• *يوجد تعليمات اخري تكون مع الاداره العليا فقط*  <a:VipClient:1445841199113048107>


━━━━━━━━━━━━━━━━━━━━
***التزامك بالتعليمات يضمن بيئة موثوقه للجميع*** <:067:1445482034905612289>  
━━━━━━━━━━━━━━━━━━━━
`
    },
    design: {
      title: "تعليمات شراء تصميم <:veracity:1445474364614115398>",
      color: "Blue",
      text: `
━━━━━━━━━━━━━━━━━━━━
 **تعليمات شراء تصميم** <:veracity:1445474364614115398>
━━━━━━━━━━━━━━━━━━━━


• *التحويل دائما يكون ل <@930157630960320542> ولا نحمل مسؤليه التحويل ل شخص اخر*  <a:thelife:1445474941729509581>

• *التحويل يكون في روم https://discord.com/channels/1445143033590054986/1455154191306850385 فقط ولا نحمل مسؤليه التحويل في مكان اخر *  <a:thelife:1445474941729509581>

• *يمنع مراسله المصمم في خاصه جميع الحديث داخل التذكره*  <a:thelife:1445474941729509581>

• *السعر يحدد من البوت تلقائيا وليس من المصمم*  <a:thelife:1445474941729509581>

• *اجباري عليك طلب الفاتوره لضمان حقكك في المستقبل*  <a:thelife:1445474941729509581>

• *مده تسليم الطلب يحددها البوت وليس البائع واذا تم نفاذ مده الاستلام ولم تستلم من حقكك طلب الاسترجاع*  <a:thelife:1445474941729509581>


━━━━━━━━━━━━━━━━━━━━
 **لماذا يجب قرائه التعليمات ؟** <a:KinGsLaW:1445481312042352741>
━━━━━━━━━━━━━━━━━━━━


• *لتجنب اي معامله احتيال قادمه من البائع*  <a:FG0:1445481479181304041>

• *لضمان حققك في المستقبل*  <a:FG0:1445481479181304041>

• *للخف من محاوله الاحتيال*  <a:FG0:1445481479181304041> 



• *يوجد تعليمات اخري تكون مع الاداره العليا فقط*  <a:VipClient:1445841199113048107>


━━━━━━━━━━━━━━━━━━━━
***التزامك بالتعليمات يضمن بيئة موثوقه للجميع*** <:067:1445482034905612289>  
━━━━━━━━━━━━━━━━━━━━
`
    },
    mediator: {
      title: " تعليمات أخذ وسيط <a:KinGsLaW:1445497383650857182>",
      color: "Gold",
      text: `
• *يجب ان يكون الوسيط من وسطاء العرب*  <a:thelife:1445474941729509581>

• *جميع الضرائب علي العميل وليس علينا*  <a:thelife:1445474941729509581>

• *يمنع ان العميل هو الذي يفتح تكت وساطه بل مسؤل الوساطه فقط*  <a:thelife:1445474941729509581>

• *يمنع دخول وساطه غير معه رتبه مسؤل الوسطاء*  <a:thelife:1445474941729509581>

• *عندما تستلم المنتج يجب عليك تكمله باقي الاجرائات في التذكره الاساسيه*  <a:thelife:1445474941729509581>

• *نقبل عمليه الوساطه في المنتجات والبرمجيات فقط ولا نقبل في التصاميم*  <a:thelife:1445474941729509581>


*** شكرا لكم جميعا علي تفهمكم معنا <a:49:1445485648441118822> ***

`
    }
  };
  return contents[type];
}

/* ===============================
   إرسال بانل تلقائي عند تشغيل البوت
================================ */
client.once("ready", async () => {
  try {
    const channel = await client.channels.fetch(instructionsChannelId);
    if (!channel) return console.error("Channel not found for instructions panel.");

    await channel.send({
      embeds: [instructionsEmbed()],
      components: [instructionsMenu(), instructionsRestartButton()]
    });

    console.log("✅ بانل تعليمات الخدمة تم إرسالها تلقائيًا في الروم.");
  } catch (err) {
    console.error("Error sending instructions panel:", err);
  }
});

/* ===============================
   التعامل مع التفاعلات
================================ */
client.on("interactionCreate", async interaction => {
  try {
    if (!interaction.isChatInputCommand() && !interaction.isStringSelectMenu() && !interaction.isButton()) return;

    // أمر /instructions
    if (interaction.isChatInputCommand() && interaction.commandName === "instructions") {
      await interaction.reply({
        embeds: [instructionsEmbed()],
        components: [instructionsMenu(), instructionsRestartButton()],
        ephemeral: false
      });
    }

    // التعامل مع اختيار Select Menu
    if (interaction.isStringSelectMenu() && interaction.customId === "instructions_select") {
      const data = instructionsContent(interaction.values[0]);
      const embed = new EmbedBuilder()
        .setColor(data.color)
        .setTitle(data.title)
        .setDescription(data.text);

      // إرسال في الخاص
      await interaction.user.send({
        embeds: [embed],
        components: [instructionsLinks()]
      });

      await interaction.reply({
        content: " تم إرسال التعليمات في الخاص <a:VipClient:1445841199113048107>",
        ephemeral: true
      });
    }

    // التعامل مع زر Restart
    if (interaction.isButton() && interaction.customId === "instructions_restart") {
      await interaction.update({
        embeds: [instructionsEmbed()],
        components: [instructionsMenu(), instructionsRestartButton()]
      });
    }

  } catch (err) {
    console.error("Instructions Command Error:", err);
  }
});

/* ===============================
   LOGIN
================================ */
client.login(config.token);
