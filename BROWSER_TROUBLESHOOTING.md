# Browser Troubleshooting Guide

## 🚨 **If Multiple Projects Are Not Working**

If your old project is also not working, this indicates a browser-related issue rather than a CORS configuration problem.

## 🔧 **Step-by-Step Browser Fix**

### 1. **Clear Browser Cache and Data**

#### Chrome/Edge:
1. Press `Ctrl + Shift + Delete`
2. Set time range to "All time"
3. Check ALL boxes:
   - Browsing history
   - Cookies and other site data
   - Cached images and files
   - Site settings
4. Click "Clear data"
5. **Restart browser completely**

#### Firefox:
1. Press `Ctrl + Shift + Delete`
2. Set time range to "Everything"
3. Check ALL boxes
4. Click "Clear Now"
5. **Restart browser completely**

### 2. **Disable Browser Extensions**

1. Open browser settings
2. Go to Extensions/Add-ons
3. **Disable ALL extensions temporarily**
4. Test your application
5. Re-enable extensions one by one to identify the culprit

### 3. **Try Incognito/Private Mode**

1. Open a new incognito/private window
2. Navigate to your application
3. Test if it works in private mode
4. If it works in private mode, the issue is with your browser profile

### 4. **Reset Browser Settings**

#### Chrome/Edge:
1. Go to Settings → Advanced → Reset and clean up
2. Click "Restore settings to their original defaults"
3. Click "Reset settings"

#### Firefox:
1. Go to Help → Troubleshooting Information
2. Click "Refresh Firefox"
3. Confirm the reset

### 5. **Check Network Settings**

1. Open browser DevTools (F12)
2. Go to Network tab
3. Check "Disable cache" checkbox
4. Try your application again

### 6. **Try Different Browser**

1. Test your application in a different browser
2. If it works in another browser, the issue is with your primary browser
3. If it doesn't work in any browser, the issue is with your application

## 🔍 **Advanced Troubleshooting**

### Check for Proxy/VPN Issues:
1. Disable any VPN or proxy services
2. Check Windows proxy settings
3. Try connecting directly to the internet

### Check Firewall/Antivirus:
1. Temporarily disable Windows Firewall
2. Temporarily disable antivirus software
3. Test your application
4. Re-enable security software and add exceptions if needed

### Check Hosts File:
1. Open `C:\Windows\System32\drivers\etc\hosts` as administrator
2. Check for any entries blocking localhost
3. Remove any suspicious entries

## 🧪 **Test Your Application**

After clearing browser data:

1. **Start Backend:**
   ```bash
   python start_backend.py
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Test in Browser:**
   - Open http://localhost:8080 (or 8081)
   - Open browser DevTools (F12)
   - Go to Console tab
   - Try submitting a resume analysis
   - Check for any error messages

## 📋 **Quick Diagnostic Checklist**

- [ ] Cleared browser cache and cookies
- [ ] Disabled browser extensions
- [ ] Tested in incognito/private mode
- [ ] Tried different browser
- [ ] Checked network tab in DevTools
- [ ] Verified backend is running on port 8000
- [ ] Verified frontend is running on port 8080/8081
- [ ] Checked for proxy/VPN interference
- [ ] Temporarily disabled firewall/antivirus

## 🆘 **If Nothing Works**

1. **Restart your computer**
2. **Try a different network** (mobile hotspot)
3. **Check if the issue persists on another device**
4. **Consider reinstalling your browser**

## 📞 **Get Help**

If you're still having issues after trying all these steps, please provide:
- Browser name and version
- Operating system version
- Screenshots of browser console errors
- Network tab information from DevTools
