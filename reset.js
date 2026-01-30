module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "npm uninstall -g @google/gemini-cli"
        ]
      }
    },
    {
      method: "fs.rm",
      params: {
        path: ".installed"
      }
    }
  ]
}
