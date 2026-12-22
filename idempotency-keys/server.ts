import express from 'express'

const app = express()
const PORT = 3000

const items: Map<string, string> = new Map();
type ResponseBody = {
    status: number,
    body: {
        id: string
        item: string
    }
}

const IdempotencyKeyStorage: Map<string, ResponseBody> = new Map()

app.use(express.json())

app.post('/orders', (req, res) => {
    const key = req.get('Idempotency-Key') || ''

    if (!key) {
        res.status(400).json({
            error: "400 Bad Request",
            message: "Requires Idempotency-Key Header"
        })
        return
    }

    const duplicateItem = IdempotencyKeyStorage.get(key)

    if (duplicateItem) {
        if (req.body.item !== duplicateItem.body.item) {
            res.status(422).json({
                error: "422 Unprocessable Content",
                message: "Server could not complete the request"
            })
        }
        res.status(duplicateItem.status).json(duplicateItem.body)
        return
    }

    const {item} = req.body
    const id = crypto.randomUUID()
    items.set(id, item)
    res.status(201).json({id, item})
    const responseBody: ResponseBody = {status: res.statusCode, body: {id: id, item: item}}
    IdempotencyKeyStorage.set(key, responseBody)
})

app.get('/orders', (req, res) => {
    res.status(200).json(Object.fromEntries(items))
})

app.listen(PORT, (err) => {
    if (err) console.log(err)
    console.log('Server is listening on port ', PORT)
})