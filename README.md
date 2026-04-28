# SIMAJU Module Template

This is a boilerplate for creating a custom business module in **SIMAJU CORE FRAMEWORK**.

## Usage
1. Clone this repository or copy its contents.
2. Rename `example.*.js` files to match your module name (e.g., `inventory.route.js`).
3. Update `module.json` with your details.
4. Push to your own Git repository.
5. In SIMAJU CLI, run:
   ```bash
   mji module:install <your-git-url> <your-module-name>
   ```

The core router will automatically discover and load your `.route.js` file!
