// @ts-check

/**
 * Serverless function to serve the landing page with Vercel Analytics
 */
export default async (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Get dynamically generated GitHub stats on your READMEs!">
  <title>GitHub Readme Stats</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      background: white;
      border-radius: 12px;
      padding: 48px;
      max-width: 600px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      text-align: center;
    }
    h1 {
      font-size: 2.5rem;
      color: #2d3748;
      margin-bottom: 16px;
    }
    p {
      font-size: 1.125rem;
      color: #4a5568;
      margin-bottom: 32px;
      line-height: 1.6;
    }
    .btn {
      display: inline-block;
      background: #667eea;
      color: white;
      padding: 12px 32px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      margin: 8px;
    }
    .btn:hover {
      background: #5a67d8;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }
    .btn-secondary {
      background: #48bb78;
    }
    .btn-secondary:hover {
      background: #38a169;
      box-shadow: 0 4px 12px rgba(72, 187, 120, 0.4);
    }
    .logo {
      width: 80px;
      height: 80px;
      margin-bottom: 24px;
    }
    .footer {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #e2e8f0;
      font-size: 0.875rem;
      color: #718096;
    }
  </style>
</head>
<body>
  <div class="container">
    <img 
      src="https://res.cloudinary.com/anuraghazra/image/upload/v1594908242/logo_ccswme.svg" 
      alt="GitHub Readme Stats Logo" 
      class="logo"
    />
    <h1>GitHub Readme Stats</h1>
    <p>Get dynamically generated GitHub stats on your READMEs!</p>
    <div>
      <a href="https://github.com/anuraghazra/github-readme-stats" class="btn">View on GitHub</a>
      <a href="https://github.com/anuraghazra/github-readme-stats#readme" class="btn btn-secondary">Documentation</a>
    </div>
    <div class="footer">
      <p>Powered by Vercel</p>
    </div>
  </div>
  
  <!-- Vercel Web Analytics -->
  <script>
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  </script>
  <script defer src="/_vercel/insights/script.js"></script>
</body>
</html>`);
};
