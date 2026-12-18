# AutoLogin - Multi-Device

**Status:** Production Ready 🚀

Automatic login userscript for network hardware devices used in ISP environments. Supports 27+ device types with encrypted credential storage and flexible URL matching.

## Features

**✅ Tons of Supported Devices** : UBNT, Mimosa, Cambium, Cisco, HP iLO, Dell iDRAC, SonicWall, LANCOM, and more  
**✅ Flexible URL Matching** : IP subnets and hostname patterns with wildcards  
**✅ Secure Storage** : AES-256 encryption with master password  
**✅ Auto Detection** : Identifies device type automatically  
**✅ Smart Retry** : Tries multiple passwords until successful  
**✅ Theme Control** : Dark/light mode on supported devices  
**✅ Captcha Solving** : Auto-fills VSol captchas  
**✅ Customer Models** : Separate credentials for certain customer devices  

## Installation

### Requirements

- Browser with userscript extension:
  - [ScriptCat](https://scriptcat.org/) (recommended)
  - [Tampermonkey](https://www.tampermonkey.net/)
  - Violentmonkey or Greasemonkey

### Install the Script

1. Install a userscript manager extension
2. [![Install userscript](https://img.shields.io/badge/INSTALL-UserScript-green?logo=javascript&logoColor=white)](https://raw.githubusercontent.com/NimbusSage/AutologinMultiDevice/main/AutologinMultidevice.user.js)
3. Confirm installation when prompted
4. Configure network settings (see Network Configuration below)

---

## Quick Start

### First Time Setup

1. Visit any device login page
2. You'll be prompted to create a master password
3. Add passwords in Settings for each device type
4. Script automatically logs in using saved credentials

### Access Settings

1. Click your userscript extension icon, or right click on a web page
2. Find "AutoLogin - Multi-Device" in the menu
3. Click "AutoLogin Settings"
4. Configure passwords for your devices

### Security

- **Secure Storage:** AES-256-CBC encryption with HMAC-SHA256 authentication on every stored credential
- **Session Lock:** Enter password once per browser session
- **No Cloud Storage:** Everything stored locally in browser
- **Change Password:** Settings → Security Settings

---

## Network Configuration

The script only runs on explicitly configured networks for security. Configure in Settings → Network Configuration.

### IP Subnet Matching

Configure CIDR subnets where the script should run:
- `192.168.1.0/24` - Single subnet (192.168.1.0-255)
- `10.0.0.0/8` - Large network (all 10.x.x.x addresses)
- `172.16.0.0/12` - Private range (172.16.0.0-172.31.255.255)

**Example:** Accessing device at `192.168.1.1` requires subnet `192.168.1.0/24` enabled.

### Hostname Pattern Matching

Configure hostname patterns with wildcard support:
- `example.com/*` - Match exact domain with any path
- `*.example.com/*` - Match any subdomain with any path
- `demo.sonicwall.com/*` - Match specific subdomain with any path

**Example:** Accessing device at `demo.sonicwall.com/login` requires pattern `demo.sonicwall.com/*` enabled.

### Configuration Steps

1. Open AutoLogin Settings
2. Scroll to "Network Configuration"
3. Expand "Network Subnets" or "Hostname Patterns"
4. Click "Add Custom Subnet" or "Add Hostname Pattern"
5. Enter subnet (CIDR) or hostname pattern
6. Pattern is automatically enabled
7. Use checkboxes to enable/disable as needed

**Security Note:** Script will NOT run on any URL that isn't explicitly configured. You'll receive a notification if you visit an unconfigured network.

---

## Supported Devices

| Device Types | Brands / Models |
| ------------- | -------------- |
| **Routers & Switches** | MikroTik(RouterOS & SwOS), Cisco( Catalyst IOS-XE 3XXX/8XXX/9XXX, Business Smart Switches, Business RV Routers, Business Wireless APs), Juniper(Junos OS J-Web), Aruba(ArubaOS), LANCOM(LCOS - routers, switches, aps), DrayTek(VigorOS - routers, switches, aps), Netonix, Extreme EXOS, Linksys (Velop Mesh, SmartWiFi, LRT routers, LGS switches, LAPAC aps, 5G routers), TRENDnet (most TEG, TI, TL, TPE switches), Tenda switches, NetComm 3G/4G routers, Cudy routers/aps, Peplink Balance series(and others), OpenWRT, OPNSense, pfSense |
| **WISP Radios** | Mimosa(B5/11, A5, C5x, G2), Cambium(PTP/PTMP APs & SMs), Aviat(WTMXXXX), Tarana Wireless, BaiCells enodeB, BlinQ enodeB |
| **Network Controllers** | ONOS, TP-Link Omada & PharOS, NextEPC / Open5gs, RUCKUS SmartZone |
| **Server/NAS Controllers** | Proxmox VE, VMWare ESXi (v6.X-v8.X), openmediavault, TrueNAS Community/SCALE, Synology/Xpenology (DSM 7.X), UNRAID, HP iLO (4 & 5), Dell iDRAC |
| **Firewalls / VPNs** | Fortinet Fortigate, Sophos XG, SonicWall SonicOS, Check Point Gaia, Peplink FusionHub |
| **UBNT/Ubiquiti** | Wave (MLO5/6), AirOS (AC/AF/M), EdgeSwitch, Fiber OLT/ONU |
| **VSol** | OLT GPON, ONU XPON/D401, WiFi Routers |
| **Others** | Schneider UPS |

---

## Usage Tips

### Per-Device Control
- Enable/disable autologin for specific device types in Settings
- Configure separate passwords for customer vs infrastructure devices
- Customize customer device model detection (UBNT, Mimosa, MikroTik, etc..)

### Theme Preferences
- Set dark/light/system theme for supported devices
- Automatically applied after successful login
- Configure in Settings → Theme Settings

### Troubleshooting
- **Script not running?** Check Network Configuration - add subnet or hostname pattern
- **Not logging in?** Check passwords in Settings
- **Wrong credentials?** Add/update passwords for device type
- **Master password?** Reset in Settings → Security (re-enter credentials)
- **Debug mode:** Toggle in Settings → Debug Settings

---

## How It Works
1. **Detection:** Identifies device type from page structure and URL
2. **Credential Lookup:** Gets encrypted passwords for device type
3. **Auto-Fill:** Fills username/password fields with proper events
4. **Submit:** Clicks login button and monitors for success
5. **Retry:** If login fails, tries next password automatically
6. **Notification:** Shows success/failure message when done

### Smart Features
- **Detection Cache:** 2-second cache eliminates redundant checks (90% faster)
- **Captcha Solving:** VSol devices auto-solved using algorithm/interception
- **XHR Injection:** MikroTik SwOS authenticated via XHR interception
- **Session Memory:** Remembers last attempt to resume after page reload

---

## Developer Info

### Tech Stack
- Pure JavaScript (ES6+)
- CryptoJS 4.2.0 (bundled in the script, not loaded from a CDN) for AES-256-CBC encryption
- Greasemonkey APIs (GM_getValue, GM_setValue, etc.)
- Runs at `document-start` for early detection

### Code Structure
```bash
AutologinMultidevice.user.js
├── Security Module (CryptoJS encryption)
├── Detection System (25+ device types, cached)
├── Login Logic (smart retry with session memory)
├── Settings UI (embedded inline HTML)
└── Device Handlers (device-specific login flows)
```

### Key Functions
- `detectLoginType()` - Identifies device (cached, 90% faster)
- `doLoginAttempt()` - Handles login submission
- `SecureStorage` - AES-256 encrypted storage wrapper
- `isLoginSuccessful()` - Verifies login completion

---

## Configuration

### Global Constants
- `CREDENTIAL_KEYS` - List of all device type keys
- `DEVICE_CATEGORIES` - Default usernames per device
- `DETECTION_CACHE_TTL` - Cache duration (2000ms default)
- `DEBUG` - Enable debug logging (false in production)

### Storage Keys
- `autologin_master_config` - Master password config
- `autologin_session_key` - Session encryption key
- `[DeviceType]` - Encrypted credentials per device
- `subnet_config` - Configured IP subnets (CIDR notation)
- `hostname_config` - Configured hostname patterns with wildcards
- `UBNT_CUSTOMER_MODELS` - Customer device models
- `MIMOSA_CUSTOMER_MODELS` - Mimosa customer models

---

## License & Support

**Author:** Ethan Ludwig (NimbusSage)
**Repository:** https://github.com/NimbusSage/AutologinMultiDevice
**Issues:** Report bugs via repository issues

**Note:** This script is provided as-is for ISP/network administration use. Use responsibly and only on devices you have authorization to access.

---

## FAQ

**Q: Is this secure?**
A: Yes. Credentials are encrypted with AES-256-CBC and each ciphertext is authenticated with HMAC-SHA256. The master password is stretched with PBKDF2 at 310,000 iterations. All credentials stay in local browser storage; nothing is sent to a cloud service.

**Q: Does it work on HTTP devices?**
A: Yes. CryptoJS works on both HTTP and HTTPS.

**Q: Can I use different passwords per device?**
A: Yes. Add multiple passwords per device type in Settings.

**Q: What if I forget my master password?**
A: Reset in Settings → Security. You'll lose and need to re-enter all credentials!

**Q: Does it work offline?**
A: Yes. Settings and all features work offline after installation.

**Q: How do I update?**
A: Your userscript manager checks for updates automatically.

---
