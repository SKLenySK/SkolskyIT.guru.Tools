# SkolskyIT.guru – nástroje / tools

Bezplatné nástroje na správu počítačov so systémom Windows a Microsoft Intune.
Free tools for managing Windows computers and Microsoft Intune.

**Web:** https://tools.skolskyit.guru/

<!-- TOOLS:START -->
| Nástroj / Tool | Verzia | Stiahnuť / Download | Popis |
|---|---|---|---|
| [Intune Monitor](https://tools.skolskyit.guru/intunemonitor/) | 1.2.2 | [SITGIntuneMonitor.exe](https://github.com/SKLenySK/SkolskyIT.guru.Tools/releases/download/intunemonitor/v1.2.2/SITGIntuneMonitor.exe) | Živé sledovanie toho, čo Intune robí na počítači, a zber diagnostiky do ZIP. |
| [Enrollment Analyzer](https://tools.skolskyit.guru/enrollmentanalyzer/) | 0.1.0 | [SITGenrollmentAnalyzer.exe](https://github.com/SKLenySK/SkolskyIT.guru.Tools/releases/download/enrollmentanalyzer/v0.1.0/SITGenrollmentAnalyzer.exe) | Zistí, prečo sa zariadenia nezapíšu do Intune, a poradí, ako to opraviť. Nastavenia tenantu len číta. |
| [PrintProvisioner](https://tools.skolskyit.guru/printprovisioner/) | 1.2.1 | [SITGPrintProvisioner.exe](https://github.com/SKLenySK/SkolskyIT.guru.Tools/releases/download/printprovisioner/v1.2.1/SITGPrintProvisioner.exe) | Pripraví inštalačný balík sieťovej tlačiarne pre Microsoft Intune, otestuje ho a nahrá. |
| [OneDrive Health Analyzer](https://tools.skolskyit.guru/onedrivehealthanalyzer/) | 0.8.1 | [SITGonedriveHealthAnalyzer.exe](https://github.com/SKLenySK/SkolskyIT.guru.Tools/releases/download/onedrivehealthanalyzer/v0.8.1/SITGonedriveHealthAnalyzer.exe) | Zistí, prečo má OneDrive problém so synchronizáciou: počet položiek, preplnené priečinky, dlhé cesty a stav klienta. Vie ho aj reštartovať a resetovať. |
<!-- TOOLS:END -->

Všetky súbory sú podpísané certifikátom **Mgr. Michal Lenhart - IT services**. Pri každom vydaní je
uvedený SHA-256. Zdrojové kódy sú v samostatných repozitároch; tu sú len vydania a stránky.

All files are signed with the **Mgr. Michal Lenhart - IT services** certificate. Every release lists
its SHA-256. Source code lives in separate repositories; this one holds only releases and pages.

## Pre aplikácie / For apps

Manifest so všetkými nástrojmi: `https://tools.skolskyit.guru/catalog.json`,
pre jeden nástroj: `https://tools.skolskyit.guru/<id>/latest.json`
(`version`, `exe_url`, `exe_sha256`, `exe_size`, `released`, `url`).
