import { useState, useEffect } from "react"
import Editor from "react-simple-code-editor"
import Prism from "prismjs"
import "prismjs/themes/prism-tomorrow.css"

import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"

import axios from "axios"
import "./App.css"

function App() {
  const [code, setCode] = useState(`function sum(a, b) {
  return a + b
}`)

  const [review, setReview] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Prism.highlightAll()
  }, [])

  const reviewCode = async () => {
    try {
      setLoading(true)
      const response = await axios.post(
        "/ai/get-review",
        { code }
      )
      setReview(response.data)
    } catch (error) {
      setReview("❌ Error while reviewing code. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      {/* LEFT PANEL */}
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              Prism.highlight(code, Prism.languages.javascript, "javascript")
            }
            padding={16}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 15,
              outline: "none",
            }}
          />
        </div>

        <div className="review" onClick={reviewCode}>
          {loading ? "Reviewing..." : "Review"}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right">
        {review ? (
          <Markdown rehypePlugins={[rehypeHighlight]}>
            {review}
          </Markdown>
        ) : (
          <p style={{ opacity: 0.6 }}>
            🧠 AI review will appear here...
          </p>
        )}
      </div>
    </main>
  )
}

export default App
