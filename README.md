# AutoLogin - Multi-Device

AutoLogin is a single JavaScript userscript that signs in to the web interfaces of network devices, servers, firewalls and storage. It detects 48 types of devices on its own, from the page, and tries your saved passwords in order until one works. If you open dozens of device login pages in a day, it handles the typing and the retrying so you do not have to.

## Features

- **Automatic detection**: identifies which of 48 device types it is looking at.
- **Ordered password attempts**: for each device type you save one or more passwords, and username and password pairs where a device needs them. AutoLogin tries them in order.
- **Lockout protection**: after too many failed attempts it stops, so it does not lock the account on the device. A button on the page pauses and resumes it.
- **Separate customer credentials**: Ubiquiti, Mimosa, Cambium and VSol have two entries each, one for infrastructure and one for customer devices. For Ubiquiti and Mimosa you choose which customer models are recognized.
- **Network allowlist**: the script loads on every page but only acts on addresses you allow. The private ranges `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16` are allowed from the start, and you can add subnets in CIDR form and hostname patterns with wildcards.
- **Encrypted storage**: every saved login is encrypted with AES-256-CBC and authenticated with HMAC-SHA256. The key comes from your master password through PBKDF2-SHA256 with 310,000 iterations.
- **Encrypted sharing**: export the device types you choose as one encrypted file, protected by a generated 25-character passphrase you send separately. The person who imports the file sees a preview first, and importing adds to what they have or replaces it.
- **Per-type toggle**: each device type can be switched off in the settings.
- **Theme and captcha**: sets a light, dark or system theme on Ubiquiti Wave (MLO5, MLO6), AF60 and AF60-LR devices, and fills in the captcha on VSol login pages.
- **Works on HTTP and HTTPS**: no internet connection needed after the script is installed.

## Install

1. Install a userscript manager: [ScriptCat](https://scriptcat.org/) (recommended), [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/) or [Greasemonkey](https://www.greasespot.net/).
2. [Install AutoLogin](https://raw.githubusercontent.com/NimbusSage/AutologinMultiDevice/main/AutologinMultidevice.user.js) and confirm the installation when your userscript manager prompts you.
3. After that, the userscript manager checks for updates by itself.

## First use

1. Open the login page of a device on your private network.
2. Open the menu of your userscript manager and choose "AutoLogin Settings".
3. Open the device type and add a password.
4. AutoLogin asks you to create a master password of at least 8 characters. Nothing is saved until you do.
5. Reload the login page. AutoLogin signs in.

![The AutoLogin settings window showing a dark list titled "Device Credentials" with one collapsed row for each device type, from Ubiquiti Wave to BaiCells.](docs/images/settings.png)

## Where it runs

The script loads on every page in your browser, but it only acts on addresses you allow. The private ranges `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16` are allowed from the start, and you can switch any of them off. You add other subnets in CIDR form and hostname patterns with wildcards under Network Configuration in the settings.

The settings only open on a page whose address is allowed. To allow your first public address or hostname, open the settings from a page on your private network.

- `192.168.1.0/24`: one subnet.
- `example.com/*`: one host with any path.
- `*.example.com/*`: every subdomain with any path.

## Security

- Every saved login is encrypted with AES-256-CBC and authenticated with HMAC-SHA256. The key is derived from your master password through PBKDF2-SHA256 with 310,000 iterations.
- The crypto library, CryptoJS 4.2.0, is bundled in the script. It is not loaded from another server.
- Logins are stored in the storage of your userscript manager, in your browser. There is no server and no account.
- You unlock once per browser session. After 5 minutes without activity it locks again, unless you turn that off. "AutoLogin Lock Now" in the userscript manager menu locks it at once.
- The settings window shows saved passwords in readable text while it is open. Close it when you are done.
- A forgotten master password cannot be recovered. There is no reset button. Delete the script's stored data in the userscript manager and enter your logins again.
- If you choose Skip when AutoLogin asks for the master password, it stays off on that page.
- Use this script only on devices you are authorized to access.

## Supported devices

| Type | Brands and models |
|---|---|
| **Routers and switches** | MikroTik (RouterOS and SwOS), Cisco (Catalyst IOS-XE 3XXX, 8XXX and 9XXX, Business switches, RV routers and wireless access points), Juniper (J-Web), Aruba (ArubaOS), LANCOM (LCOS), DrayTek (VigorOS), Netonix, Extreme (EXOS), Linksys (Velop, SmartWiFi, LRT, LGS, LAPAC and 5G routers), TRENDnet (TEG, TI, TL and TPE switches), Tenda switches, NetComm 3G and 4G routers, Cudy, Peplink Balance, OpenWrt, OPNsense, pfSense |
| **Wireless ISP radios** | Mimosa (B5, B11, A5, C5x, G2), Cambium (PTP and PTMP), Aviat WTM, Tarana, BaiCells, BlinQ |
| **Ubiquiti** | Wave (MLO5, MLO6), airOS (AC, AF, M), EdgeSwitch, fiber OLT and ONU |
| **VSol** | GPON OLT, XPON ONU, WiFi routers |
| **Network controllers** | ONOS, TP-Link Omada and Pharos, NextEPC and Open5GS, RUCKUS SmartZone |
| **Firewalls and VPN** | Fortinet FortiGate, Sophos XG, SonicWall SonicOS, Check Point Gaia, Peplink FusionHub |
| **Servers and storage** | Proxmox VE, VMware ESXi (6.x to 8.x), openmediavault, TrueNAS, Synology DSM 7, Unraid, HP iLO (4 and 5), Dell iDRAC, Supermicro IPMI |
| **Power** | Schneider UPS |

## Troubleshooting

- **Nothing happens on a page**: the script only acts on addresses you have allowed. Check Network Configuration in the settings and add the subnet or hostname pattern. The settings themselves only open on an allowed page, so start from a page on your private network.
- **It does not sign in**: open the settings, find the device type, and check that a password is saved for it. Make sure the device type is not switched off.
- **It stopped trying**: AutoLogin stops after too many failed attempts to avoid locking the account on the device. Correct the saved password in the settings, then reload the page.
- **Forgotten master password**: a forgotten master password cannot be recovered. Delete the script's stored data in your userscript manager, then set up your logins again.
- **Updates**: the userscript manager checks for updates by itself after installation. You do not need to reinstall.

## Development

Run `node dev/test.js` to run the tests. They need Node.js and no packages, and they run against the same file that users install. Report security problems through the private report button described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
