module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "npm install -g @google/gemini-cli"
        ]
      }
    },
    {
      method: "fs.write",
      params: {
        path: ".installed",
        text: "installed"
      }
    }
  ]
}
