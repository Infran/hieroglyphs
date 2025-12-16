import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
import { exec } from "child_process";
import crypto from "crypto";

const paletteUpdateToken = crypto.randomBytes(32).toString('hex');

// This plugin creates a dev-only endpoint to regenerate the palette examples.
// It's only active in 'serve' mode (development).
const updatePalettePlugin = {
  name: 'update-palette-plugin',
  configureServer(server) {
    server.middlewares.use('/update-palette-examples', (req, res) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end('Method Not Allowed');
        return;
      }

      const clientToken = req.headers['x-palette-update-token'];
      if (clientToken !== paletteUpdateToken) {
        res.statusCode = 403;
        res.end('Forbidden: Invalid security token.');
        return;
      }

      exec('node scripts/update-palette-examples.js', (err, stdout, stderr) => {
        if (err) {
          console.error(stderr);
          res.statusCode = 500;
          res.end('Error updating palette examples.');
          return;
        }
        console.log(stdout);
        res.statusCode = 200;
        res.end('Palette examples updated successfully.');
      });
    });
  }
};

export default defineConfig(({ mode }) => {
  // Expose the token to the client-side code in development
  const env = {
    ...process.env,
    VITE_PALETTE_UPDATE_TOKEN: mode === 'development' ? paletteUpdateToken : undefined,
  };

  return {
    plugins: [vue(), tailwindcss(), updatePalettePlugin],
    resolve: {
      alias: {
        vue: resolve(__dirname, "node_modules/vue/dist/vue.esm-bundler.js"),
      },
    },
    define: {
      'process.env': env
    }
  };
});
