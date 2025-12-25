require("dotenv").config()
const path = require("path")
const express = require("express")

const app = require("./src/app")

const PORT = process.env.PORT || 3000

// ===== SERVE FRONTEND BUILD =====
const rootDir = path.resolve(__dirname, "..")

app.use(express.static(path.join(rootDir, "Frontend", "dist")))

// React routing support
app.get("*", (req, res) => {
  res.sendFile(
    path.join(rootDir, "Frontend", "dist", "index.html")
  )
})

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
