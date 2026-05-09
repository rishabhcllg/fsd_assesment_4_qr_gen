const express = require('express')
const qrcode = require('qrcode')
const path = require('path')

const app = express()
const PORT = 3000

app.use(express.json())
app.use(express.static(path.join(__dirname)))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

app.post('/generate', async (req, res) => {
    const { text } = req.body

    if (!text || text.trim() === '') {
        return res.status(400).json({ error: 'Text is required' })
    }

    try {
        const qrDataUrl = await qrcode.toDataURL(text, {
            width: 300,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            }
        })
        res.json({ qr: qrDataUrl })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
