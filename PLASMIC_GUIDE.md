# How to Port ScaleUp.ai to Plasmic

Plasmic is a visual builder for React. To use this design in Plasmic, you need to use a **Next.js** codebase. Plasmic does not import raw HTML/Node.js apps directly.

Here is the step-by-step guide to setting up a Plasmic project with this codebase.

## Step 1: Create a Plasmic Project
1.  Log in to [Plasmic](https://plasmic.app).
2.  Create a new project. Select **"Next.js"** as the framework.
3.  Click the **"Code"** button in the top bar and select **"Connect to GitHub"**.
4.  Follow the flow to create a new GitHub repository for your Plasmic project.

## Step 2: Clone the Repository
Once Plasmic creates the repo, clone it to your local machine:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
npm install
```

## Step 3: Add Tailwind CSS
The current design uses Tailwind CSS. Ensure your Next.js project has Tailwind configured.
1.  If not present, install Tailwind:
    ```bash
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    ```
2.  Update `tailwind.config.js` to include your component paths.
3.  Add the custom colors and fonts from our design to `globals.css` (see `plasmic-export/globals.css`).

## Step 4: Copy Components
I have prepared the React versions of your site's sections in the `plasmic-export/components` folder.
1.  Copy the `plasmic-export/components` folder into your Next.js project's `components` folder.
2.  Copy the `plasmic-export/globals.css` content into your project's `styles/globals.css` (or `app/globals.css`).

## Step 5: Register Components in Plasmic
To use these code components inside the Plasmic visual editor:

1.  Open `plasmic-init.ts` (usually in the root or `utils` folder).
2.  Import and register the components:

```typescript
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { QuadrantGrid } from '@/components/QuadrantGrid';
import { MindMap } from '@/components/MindMap';
import { Footer } from '@/components/Footer';

// ... inside PLASMIC.registerComponent ...

PLASMIC.registerComponent(Header, {
  name: 'Header',
  props: {}
});

PLASMIC.registerComponent(Hero, {
  name: 'Hero',
  props: {
    title: 'string',
    subtitle: 'string'
  }
});

PLASMIC.registerComponent(QuadrantGrid, {
  name: 'QuadrantGrid',
  props: {}
});

PLASMIC.registerComponent(MindMap, {
  name: 'MindMap',
  props: {}
});

PLASMIC.registerComponent(Footer, {
  name: 'Footer',
  props: {}
});
```

## Step 6: Run the Dev Server
```bash
npm run dev
```
Plasmic will detect the registered components. You can now drag and drop `Header`, `Hero`, `MindMap`, etc., onto your pages in the Plasmic Studio!

## Step 7: Deploy
When you are ready, push your changes to GitHub. Plasmic (or Vercel/Netlify connected to the repo) will build your site.
