const fs = require('fs');
const path = require('path');

module.exports = function(context) {
  const platformRoot = path.join(context.opts.projectRoot, 'platforms/android/app/src/main');
  const resXmlPath = path.join(platformRoot, 'res/xml');
  const manifestPath = path.join(platformRoot, 'AndroidManifest.xml');

  if (!fs.existsSync(resXmlPath)) {
    fs.mkdirSync(resXmlPath, { recursive: true });
  }

  // Copy network_security_config.xml
  const sourceConfigPath = path.join(context.opts.projectRoot, 'network_security_config.xml');
  const destConfigPath = path.join(resXmlPath, 'network_security_config.xml');
  fs.copyFileSync(sourceConfigPath, destConfigPath);

  // Edit AndroidManifest.xml to add networkSecurityConfig attribute
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('android:networkSecurityConfig')) {
    manifest = manifest.replace(
      /<application\b([^>]*)>/,
      '<application$1 android:networkSecurityConfig="@xml/network_security_config">'
    );
    fs.writeFileSync(manifestPath, manifest, 'utf8');
  }
};
