# Admin Practice Lab

Practice real Microsoft 365 and hybrid-identity admin work with nothing to break. A browser-based simulator of Windows Server Active Directory, the Microsoft 365 admin center, Entra ID, Intune, Exchange, and a virtual Windows laptop, all linked together. No tenant, no sign-up, no install.

Simulates hybrid identity: Active Directory, Entra Connect sync, Group Policy, hybrid join, and real help-desk scenarios.

**Try it now:** https://markplowwright.github.io/admin-practice-lab/

![Admin Practice Lab welcome page in dark mode](docs/screenshots/01-welcome.png)

> This is a learning simulator. It does not connect to Microsoft, and all users, passwords, and domains in it are fake. Nothing you do here touches a real tenant.

## Why I built this

When I was learning Microsoft 365 admin work, I kept having to use YouTube to figure out how to do things. I wanted somewhere I could just practice, so I built this to help myself. Then I realized that if I had this trouble, a lot of other people must have it too, so I made it free for anyone who is learning the same things.

## Who it's for

People who want to learn IT admin tasks before they have access to a real tenant: help desk and IT support beginners, career changers, and admins coming from Jamf or Google Admin who are learning Entra ID and Intune.

## How it works

The first time you open it, a welcome page and a 3-minute tour explain the six places you'll work and how missions work (or skip straight to Level 1). You can reopen the introduction at any time with the **Introduction walk through** button in the gray bar at the top. Then you follow a six-level path in the **Lab guide**:

| Level | What you practice |
|---|---|
| 1. Onboarding | Prepare Intune for new laptops, onboard a new hire (usage location, license, groups, Autopilot laptop), license by group |
| 2. Offboarding | Block sign-in, revoke sessions, hand off OneDrive files, reclaim the license and laptop, apply least privilege |
| 3. Compromised accounts and MFA | Contain a compromised account (password, sessions, rogue phone number, mail forwarding), roll out MFA with Conditional Access |
| 4. Intune and laptops | BitLocker disk encryption vs compliance, app deployment, Autopilot setup and enrollment errors, joining a laptop by hand and checking `dsregcmd /status` |
| 5. Hybrid identity | Active Directory users and groups, OU sync scope, Entra Connect, Group Policy, domain and hybrid join, and help-desk scenarios |
| 6. Procurement and imaging | Order a laptop or desktop and receive it by serial number, image it from USB or over PXE, set the BIOS boot order, zero-touch setup with Autopilot, install the support agent |
| 7. Interview practice | Windows networking troubleshooting on the virtual laptop: `ipconfig /all`, release and renew, a 169.254 address, static vs automatic IPv4, DNS, the ping ladder, Device Manager driver problems (Code 43, update, roll back, uninstall), sleep and power management, and writing an escalation note |

There are 21 guided missions with 73 guided steps, plus 29 real-world tickets, including 15 help-desk tickets in Level 7 "Interview practice". Every guided step names the portal and menu path and has a **Go there** button. A step is checked off when you actually do it in the lab, and when you finish a mission the guide explains **why it works that way**.

## Interview practice: Windows networking

Level 7 is 15 tickets built from questions help-desk interviews tend to ask. Each has a named user and laptop. Ten are **remote session** tickets (you join the laptop from the remote support tool: Outlook offline, a hijacked browser, a slow PC, a full disk, a missing mapped drive, OneDrive, a password loop, a printer, plus two network ones) and five are **at the desk** (the spare laptop on your bench, or a user laptop that is offline). You work as the signed-in standard user and Windows asks for the `LocalAdmin` credentials when a change needs an administrator. Use **Run** (`ncpa.cpl`, `devmgmt.msc`), the Start menu, Command Prompt and PowerShell. Each ticket is checked by the laptop's resulting network state, not by which buttons you clicked, and the 169.254 ticket also needs an escalation note with the evidence a network team would ask for.

Be clear about what this is: a simulator. The screens approximate Windows and the network is a small model (one DHCP server, one gateway, one DNS server, a few failure switches). It teaches the order of thinking, not every real-world edge case, and it is not a substitute for production experience. Out of scope: IPv6, DHCP reservations, VLANs, real driver downloads, Group Policy network settings, and Mac equivalents.

## Procurement, imaging and remote support

Order a laptop or desktop (desktops need a monitor, and a second device for a person who already has one raises a request), receive it on the staging bench by typing the serial from the box, and image it. Imaging has the Dell F12 boot menu, a BIOS Boot Sequence screen, Windows Setup partitioning, a PXE network route, and an Autopilot route for serials registered in Intune. After you install the support agent, the machine appears in Remote support and the Virtual PC, where a desktop is drawn as a monitor, keyboard, mouse and tower.

## Light and dark

The **Theme** button (start screen, and the taskbar at the bottom) cycles Auto, Light and Dark. Auto follows your computer. The choice is remembered in this browser.

## Phone version

On a phone the lab shows a small phone version instead of the laptop desktop. You can read the Learn path, the ticket queue and the knowledge base, and open the toolkit links. The hands-on screens (environment map, Microsoft admin centers, DC01, procurement and imaging, Virtual PC, remote support) show as **Desktop only** tiles with a preview picture and a button to copy the link. **View desktop version** at the bottom switches to the laptop layout, and the choice is remembered. You can also open the page with `?view=phone` or `?view=desktop`.

## Visit counting

The live site counts visits with [GoatCounter](https://www.goatcounter.com), which uses no cookies and stores no IP addresses. It also counts named events: which screens are opened, which missions and tickets are started or resolved, which knowledge base articles are opened, when hints are shown, when missions are finished, which sites the outbound links go to (the site name only, such as `github.com`), and when the phone version is used. Only fixed names from the lab are sent (for example `ticket/s14-resolved`), never anything you type. The count is private to the site owner. Running the lab locally sends nothing.

## Knowledge base

Searchable how-to articles, plus one write-up per ticket that stays locked until you resolve that ticket. **My notes** collects the ticket notes you wrote.

## Hybrid identity

The Active Directory workspace includes AD Users and Computers, Group Policy Management, and a Microsoft Entra Connect Sync panel. Practice creating and disabling users in `practice.local`, managing security-group membership, moving objects between OUs, resetting computer accounts, applying GPOs, and synchronizing selected OUs to Entra.

Synced users clearly show Windows Server AD as their source of authority. Licensing and cloud-session controls remain in Microsoft 365 and Entra. The virtual laptop supports local domain join, hybrid registration, `dsregcmd /status`, `gpupdate /force`, `gpresult /r`, and trust-relationship repair.

Directory sync uses a deterministic lab clock. The displayed 30-minute directory cycle and roughly 2-minute password-hash cycle are common defaults, not fixed Microsoft guarantees. Soft-delete restoration and license recovery are intentionally simplified teaching approximations.

## Real-world scenarios

Fourteen ticket-style exercises cover lockouts, source-of-authority password resets, onboarding, urgent offboarding, missing file-share access, GPO scope, broken domain trust, excluded sync OUs, expiring contractor access, and suspicious sign-ins, a slow laptop, ordering and imaging a desktop or replacement laptop, and a laptop whose BIOS blocks Windows 11. Hints are optional, completion checks actual state, and each completed scenario includes a cause, user-facing response, and example ticket note.

Only one scenario runs at a time in an isolated sandbox. Resetting or leaving it preserves the main lab and previously earned completion badges.

## Coming from Jamf or Google Admin?

Click the **i** icons for plain-English definitions with Jamf and Google Admin equivalents, open the **Jamf / Google** tab in the guide for a concept-by-concept translation, and read the short comparison at the end of each completed mission. The mappings are approximate because each product splits the work differently.

## Realistic failures

Enrollment can fail the way it does in a real tenant: a blocked account, a user outside the MDM user scope, a missing license (error 80180018), or device join disabled (error 801c0003). A joined but unmanaged device is fixed by correcting the scope or license and then syncing.

## Screenshots

Shown in dark mode. The app also has a light theme and follows your system setting.

**The environment map.** Start here: on-premises Windows Server on the left, the Microsoft cloud on the right, with the ticket queue beside it. Opening a ticket outlines the systems it needs.

![Environment map with the ticket queue](docs/screenshots/02-environment-map.png)

**Microsoft Entra admin center.** The cloud tools sit in a simulated browser window with a bookmarks bar for switching between them.

![Entra admin center, all users](docs/screenshots/03-entra-users.png)

**Active Directory on DC01.** A remote desktop session into the domain controller, with Users and Computers, Group Policy and Entra Connect sync. Here a new-hire ticket is open in the side panel.

![Active Directory Users and Computers on DC01](docs/screenshots/04-active-directory.png)

**Remote support console.** A generic remote support tool: join a machine, then use its processes, event log and commands.

![Remote support console](docs/screenshots/05-remote-support.png)

**BIOS and Secure Boot.** Ticket #1053: a new laptop will not take Windows 11 until the boot list is set to UEFI and Secure Boot is on.

![BIOS Secure Boot screen during imaging](docs/screenshots/06-bios-secure-boot.png)

**Virtual PC.** Click through Windows setup on a practice laptop, including joining it to Entra ID and Intune.

![Virtual PC setup screen](docs/screenshots/07-virtual-pc-setup.png)

**Knowledge base.** Searchable how-to articles. Each ticket's write-up unlocks when you resolve it.

![Knowledge base article](docs/screenshots/08-knowledge-base.png)

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

The checks behind licenses, enrollment, and mission steps live in `js/rules.js`. From the project folder:

```bash
node --test tests/rules.test.js
```

Progress is saved in your browser's `localStorage`, so it stays on that browser and device. Use **Reset lab** in the guide to start over, or the **Introduction walk through** button to see the intro again.

## Deploy to GitHub Pages

Settings > Pages > Source: **Deploy from a branch** > Branch: `main`, folder `/ (root)`.

## Known limitations

- It is a simulator. Layouts approximate the real portals, which change often, so confirm steps in Microsoft's current documentation before acting on a production tenant.
- Progress is stored only in your browser. Clearing site data resets it.
- Not every real setting exists here. The lab covers the common admin tasks above, not the full product surface.
- Not affiliated with or endorsed by Microsoft, Jamf, or Google.

## Project layout

| File | Purpose |
|---|---|
| `index.html` | Page shell. Loads the styles and scripts below. No build step. |
| `css/app.css` | Layout and portal styles |
| `css/mobile.css` | Phone version styles |
| `js/state.js` | Saved cloud tenant, on-premises AD, ids, users, groups, devices, and licenses |
| `js/rules.js` | Enrollment, AD synchronization, hybrid join, Group Policy, and mission rules. No page markup. |
| `js/ui.js` | Shared buttons, tables, wizards, and glossary |
| `js/ad.js` | AD Users and Computers, Group Policy Management, and Entra Connect Sync |
| `js/entra.js`, `js/m365.js`, `js/exchange.js`, `js/intune.js` | The four cloud admin centers |
| `js/vm.js` | Virtual Windows laptop and desktop |
| `js/procure.js` | Procurement, staging bench, imaging, BIOS, Autopilot |
| `js/remote.js` | Remote support console |
| `js/kb.js` | Knowledge base |
| `js/mobile.js` | Phone version |
| `js/guide.js` | Lab guide, welcome page, and tour |
| `js/render.js` | Drawing the page and handling clicks |
| `tests/rules.test.js` | Checks for ids, licenses, enrollment, and mission steps |

## License

© 2026 Mark Plowright. All rights reserved.

## Disclaimer

Not affiliated with or endorsed by Microsoft. Portal layouts are approximations for practice, and real portals change often. Always confirm steps in Microsoft's current documentation before acting on a production tenant.
