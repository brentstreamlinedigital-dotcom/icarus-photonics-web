# Icarus Photonics — DNS Configuration Guide (`www.icarusphotonics.co.za`)

Please add the following DNS records at your domain registrar / DNS provider to point **`www.icarusphotonics.co.za`** (and **`icarusphotonics.co.za`**) to the **Umbraco** hosting server.

---

## DNS Records to Add

| Type | Name / Host | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` *(icarusphotonics.co.za)* | `<UMBRACO_SERVER_IP>` | Auto / 3600 |
| **CNAME** *(or **A**)* | `www` *(www.icarusphotonics.co.za)* | `icarusphotonics.co.za` *(or `<UMBRACO_SERVER_IP>`)* | Auto / 3600 |

> **Note:** Replace `<UMBRACO_SERVER_IP>` with the IP address of the Umbraco hosting server. (If your Umbraco host provides a hostname instead of a static IP, use a `CNAME` record pointing to that hostname for `www`, and an `ALIAS`/`ANAME` or `A` record for `@`.)

---

## Important Checklist Before Saving

- **Remove conflicting records:** Delete any existing `A`, `AAAA`, or `CNAME` records on `@` and `www` so they do not conflict with the new records.
- **Keep email records untouched:** Do **not** modify or delete any `MX`, `SPF`, `DKIM`, or `DMARC` (`TXT`) records — this ensures your email continues working without interruption.
- **SSL & Propagation:** DNS changes typically take 15–60 minutes to propagate (up to 24 hours maximum). SSL certificates will be provisioned once propagation completes.
