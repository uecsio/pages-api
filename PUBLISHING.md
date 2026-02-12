# Publishing Guide for @your-org/pages-nestjs

This guide explains how to publish the Pages NestJS module to npm.

## 🚀 **Pre-Publishing Checklist**

### **1. Update Package Information**
- [ ] Update `package.json` with correct organization name
- [ ] Update `package.json` with correct author information
- [ ] Update `package.json` with correct repository URLs
- [ ] Verify version number is appropriate
- [ ] Ensure description and keywords are accurate

### **2. Build the Package**
```bash
cd packages/pages-nestjs
npm run build
```

### **3. Test the Build**
```bash
# Verify dist folder contains all necessary files
ls -la dist/

# Should include:
# - index.js
# - index.d.ts
# - All compiled JavaScript files
# - All TypeScript declaration files
```

### **4. Verify Package Contents**
```bash
# Check what will be included in the package
npm pack --dry-run
```

## 📦 **Publishing Steps**

### **Step 1: Login to npm**
```bash
npm login
# Enter your npm username, password, and email
```

### **Step 2: Publish the Package**
```bash
npm publish
```

**Note:** If this is a scoped package (e.g., `@your-org/pages-nestjs`), you need to be a member of the organization.

### **Step 3: Verify Publication**
```bash
# Check if the package is available
npm view @your-org/pages-nestjs

# Install the package in a test project
npm install @your-org/pages-nestjs
```

## 🔄 **Updating the Package**

### **1. Update Version**
```bash
# Patch version (bug fixes)
npm version patch

# Minor version (new features)
npm version minor

# Major version (breaking changes)
npm version major
```

### **2. Build and Publish**
```bash
npm run build
npm publish
```

## 🏢 **Organization Setup**

### **Creating an npm Organization**
1. Go to [npmjs.com](https://npmjs.com)
2. Click on your profile → "Add Organization"
3. Choose "Free" or "Pro" plan
4. Set organization name (e.g., `your-org`)
5. Invite team members

### **Publishing Scoped Packages**
```bash
# Package name must start with @organization-name/
"name": "@your-org/pages-nestjs"

# Make sure you're logged in and have access to the organization
npm whoami
npm access list
```

## 🔐 **Security Considerations**

### **1. .npmignore File**
Ensure sensitive files are not published:
- Source code (src/)
- Tests (specs/)
- Development configuration
- Git files
- CI/CD files

### **2. Package.json Security**
- Use `peerDependencies` for NestJS packages
- Don't include sensitive information in package.json
- Use `files` field to control what gets published

### **3. Access Control**
```bash
# Check who has access to your package
npm access list @your-org/pages-nestjs

# Grant access to team members
npm access grant read-write @your-org/pages-nestjs username

# Revoke access
npm access revoke @your-org/pages-nestjs username
```

## 📋 **Package.json Configuration**

### **Essential Fields**
```json
{
  "name": "@your-org/pages-nestjs",
  "version": "1.0.0",
  "description": "A reusable NestJS Pages module",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": ["dist/**/*"],
  "peerDependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/typeorm": "^10.0.0"
  }
}
```

### **Publishing Scripts**
```json
{
  "scripts": {
    "prepublishOnly": "npm run build",
    "build": "tsc",
    "clean": "rimraf dist"
  }
}
```

## 🧪 **Testing Before Publishing**

### **1. Local Installation Test**
```bash
# In the package directory
npm pack

# In a test project
npm install ../path/to/your-package.tgz
```

### **2. Import Test**
```javascript
// Test importing all exports
const { PagesModule, PagesService, Page } = require('@your-org/pages-nestjs');
console.log('All imports successful!');
```

### **3. Build Test**
```bash
# Ensure the package builds correctly in a test project
npm run build
```

## 🚨 **Common Issues and Solutions**

### **1. Access Denied**
```bash
# Error: npm ERR! 403 Forbidden - You do not have permission to publish
# Solution: Ensure you're logged in and have access to the organization
npm login
npm access list
```

### **2. Package Already Exists**
```bash
# Error: npm ERR! 409 Conflict - Package already exists
# Solution: Update version number
npm version patch
```

### **3. Invalid Package Name**
```bash
# Error: npm ERR! 400 Bad Request - Invalid package name
# Solution: Ensure package name follows npm naming conventions
# - Must be lowercase
# - Can contain hyphens and underscores
# - Scoped packages must start with @organization-name/
```

### **4. Missing Files**
```bash
# Error: Package is missing expected files
# Solution: Check .npmignore and package.json "files" field
npm pack --dry-run
```

## 📚 **Post-Publishing**

### **1. Update Documentation**
- Update README with installation instructions
- Add usage examples
- Document any breaking changes

### **2. Announce Release**
- Create GitHub release
- Update changelog
- Notify users of updates

### **3. Monitor Usage**
```bash
# Check package statistics
npm stats @your-org/pages-nestjs

# Check downloads
npm view @your-org/pages-nestjs downloads
```

## 🔗 **Useful Commands**

```bash
# Check package status
npm view @your-org/pages-nestjs

# Check package contents
npm pack --dry-run

# Unpublish (within 72 hours)
npm unpublish @your-org/pages-nestjs

# Deprecate package
npm deprecate @your-org/pages-nestjs "Use @new-package instead"

# Check who has access
npm access list @your-org/pages-nestjs
```

## 📞 **Getting Help**

- **npm Documentation**: [docs.npmjs.com](https://docs.npmjs.com)
- **npm Support**: [support.npmjs.com](https://support.npmjs.com)
- **Community**: [npm.community](https://npm.community)

## 🎯 **Next Steps After Publishing**

1. **Test Installation**: Install the package in a real project
2. **Verify Functionality**: Ensure all features work as expected
3. **Update Examples**: Provide working examples for users
4. **Monitor Issues**: Watch for bug reports and feature requests
5. **Plan Updates**: Schedule regular maintenance and updates
