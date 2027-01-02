// Editable portfolio data for Zevi / Zevi's Hub.
// Any missing information stays as a visible TODO; empty sections/items hide automatically.

window.ZEVI = window.ZEVI || {};

window.ZEVI.DATA = {
  brand: {
    name: "Zevi",
    hubName: "Zevi's Hub",
    roleSummary: "Minecraft plugins, server configuration, and web development",
    availability: "Open for small commissions",
    timezone: "Asia/Kolkata",
  },

  contact: {
    // Discord user ID & direct profile link
    discordUserId: "1587040996187701279",
    discordProfileUrl: "https://discord.com/users/1587040996187701279",
    // Discord server invite URL
    discordInviteUrl: "https://discord.gg/8f53nsYXUp",
    // GitHub profile URL
    githubUrl: "https://github.com/zevidevlol",
    // TODO: Replace with your BuiltByBit profile URL (leave empty "" to hide the BuiltByBit door)
    builtByBitUrl: "",
  },

  services: [
    {
      id: "plugins",
      num: "01",
      title: "Custom Minecraft plugins (Paper & Bukkit)",
      price: "",
      briefTemplate:
        "Service: Custom Minecraft plugin (Paper/Bukkit)\nServer version:\nWhat it should do:\nDeadline:\nBudget (optional):",
    },
    {
      id: "server-setup",
      num: "02",
      title: "Server setup and configuration",
      price: "",
      briefTemplate:
        "Service: Server setup & configuration\nGamemode / version:\nWhat needs setting up:\nDeadline:\nBudget (optional):",
    },
    {
      id: "websites",
      num: "03",
      title: "Websites in HTML, CSS and JS",
      price: "",
      briefTemplate:
        "Service: Website (HTML/CSS/JS)\nPages / purpose:\nLinks & assets available:\nDeadline:\nBudget (optional):",
    },
    {
      id: "fixes",
      num: "04",
      title: "Fixes and debugging",
      price: "",
      briefTemplate:
        "Service: Fixes & debugging\nEnvironment (Paper/Web/etc.):\nWhat is breaking + logs:\nDeadline:\nBudget (optional):",
    },
  ],

  projects: [
    {
      slug: "petbloom",
      title: "PetBloom",
      type: "Paper / Bukkit Plugin",
      status: "In development",
      confirm: true,
      tags: ["Java", "Paper", "Bukkit", "Maven", "MiniMessage"],
      caseFile: {
        problem:
          "Servers running custom mob progression often hardcode stats or mix legacy color codes with MiniMessage, making balancing and maintenance brittle.",
        built:
          "A modular Maven-based Paper/Bukkit plugin featuring four-zone mob progression with geometric health and reward scaling, item lore stats applied directly to players, and a unified text layer supporting both legacy and MiniMessage formats.",
        notes:
          "Structured around clean Java modules and Maven builds. Details flagged confirm:true until final review.",
        links: [],
      },
    },
    {
      slug: "everlynx-ai",
      title: "Everlynx AI",
      type: "AI / Small LLM",
      status: "Released",
      confirm: false,
      tags: ["Small LLM", "2+ Yrs Training", "Custom Model", "Web"],
      caseFile: {
        problem:
          "Relying on external third-party AI APIs introduces latency, recurring token costs, and dependency lock-in.",
        built:
          "Built around a dedicated small LLM model trained for over 2 years—delivering fast, focused responses directly from our own trained weights without external API dependencies.",
        notes:
          "Custom small-model architecture trained and refined over 2+ years for consistent output quality and low-footprint inference.",
        links: [],
      },
    },
    {
      slug: "strata-client",
      title: "Strata Client",
      type: "Web Spec",
      status: "Concept",
      confirm: false,
      tags: ["HTML", "CSS", "JavaScript"],
      caseFile: {
        problem:
          "Client websites often look like generic templates and lack clear build/version download tracking.",
        built:
          "A dark monochrome Minecraft client web spec featuring sharp angled sections, feature breakdowns, release changelogs, and structured download tracking.",
        notes:
          "Static front-end architecture designed for fast load times and clean versioned downloads.",
        links: [],
      },
    },
  ],

  stack: [
    {
      name: "Java",
      usage: "Core language for custom Paper and Bukkit plugins, modular mechanics, and data handling.",
      projects: ["PetBloom"],
    },
    {
      name: "Paper",
      usage: "Primary Minecraft server API target for performant event handling, async tasks, and MiniMessage support.",
      projects: ["PetBloom"],
    },
    {
      name: "Bukkit",
      usage: "Compatibility layer for standard commands, inventories, permissions, and cross-fork plugin APIs.",
      projects: ["PetBloom"],
    },
    {
      name: "Maven",
      usage: "Dependency management, shaded libraries, and reproducible plugin JAR builds.",
      projects: ["PetBloom"],
    },
    {
      name: "HTML",
      usage: "Semantic markup, accessible landmarks, native dialogs, and zero-framework static pages.",
      projects: ["Strata Client", "Everlynx AI", "Zevi Portfolio"],
    },
    {
      name: "CSS",
      usage: "Custom properties, fluid typography, CSS Grid, and sharp clip-path geometry without frameworks.",
      projects: ["Strata Client", "Everlynx AI", "Zevi Portfolio"],
    },
    {
      name: "JavaScript",
      usage: "Vanilla ES/DOM scripting for interactive UI, local brief assembly, and progressive enhancement.",
      projects: ["Strata Client", "Everlynx AI", "Zevi Portfolio"],
    },
    {
      name: "YAML",
      usage: "Readable server, permission, and plugin configuration schemas.",
      projects: ["PetBloom", "Server Setups"],
    },
  ],

  process: {
    paymentTerms: "Agreed upfront or 50/50 milestone split before build starts; exact terms confirmed in your Discord quote.",
    revisionPolicy: "Scope-matched bug fixes and reasonable adjustments included prior to final delivery.",
    faq: [
      { question: "What is the typical timeline?", answer: "Small plugins, configs, and landing pages typically wrap in a few days depending on scope; exact delivery date is confirmed before starting." },
      { question: "How does payment work?", answer: "Agreed upfront or 50/50 split on scope approval, confirmed directly on Discord." },
      { question: "How many revisions are included?", answer: "Reasonable adjustments matching the agreed scope are included during review before final handoff." },
      { question: "Do I get the source code?", answer: "Yes—full source code, YAML configs, or static site files are included on delivery." },
      { question: "Do you offer support after delivery?", answer: "Yes, bug fixes for delivered code and setup questions are covered after handoff." },
    ],
    testimonials: [
      {
        client: "Balaji Motors",
        context: "Electric E-Rickshaw Online Catalog · balajimotors.ryxer.site",
        quote:
          "Zevi built our online electric e-rickshaw catalog cleanly and got it live on balajimotors.ryxer.site without any hassle.",
      },
      {
        client: "MrsPuffy",
        context: "Minecraft Server Plugin Bundle · Integrated Webstore & Discord Bot",
        quote:
          "Everything—from the full server mechanics plugin to the webstore and Discord bot—works together smoothly and was easy to manage.",
      },
      {
        client: "RyxerEverlynx",
        context: "Everlynx AI · Custom Small LLM (2+ Years Trained)",
        quote:
          "Solid work on Everlynx AI—fast, clean, and built right around our trained small LLM model.",
      },
    ],
  },
};
