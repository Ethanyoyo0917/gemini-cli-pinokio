# Gemini CLI

Google's official AI agent for your terminal. Access Gemini 2.5 Pro with a 1M token context window directly from the command line.

## What it does

Gemini CLI is an open-source AI agent that provides direct access to Gemini from your terminal. It offers:

- **Built-in tools** for file operations, shell commands, and web fetching
- **Google Search grounding** for up-to-date information
- **1M token context window** for processing large codebases
- **Free tier access** with 60 requests/minute and 1,000 requests/day

## How to use

1. Click **Install** to install Gemini CLI globally via npm
2. Click **Start** to launch the interactive CLI
3. On first run, authenticate with your Google account
4. Start chatting with Gemini in your terminal

### Authentication Options

- **Google Account (Default)**: Free tier with generous limits
- **API Key**: For higher limits, set `GEMINI_API_KEY` environment variable

## Requirements

- Node.js 20 or higher (included with Pinokio)

## API Access

### Command Line

```bash
# Interactive mode
gemini

# Single prompt
gemini "explain this code"

# With file context
gemini "review this file" -f myfile.js
```

### Environment Variables

```bash
# Optional: Use API key instead of Google auth
export GEMINI_API_KEY="your-api-key"
```

## Links

- [GitHub Repository](https://github.com/anthropics/gemini-cli)
- [npm Package](https://www.npmjs.com/package/@google/gemini-cli)
- [Google AI Studio](https://aistudio.google.com/) (for API keys)
