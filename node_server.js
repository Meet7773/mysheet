const http = require('http');

let posts = [
    {id: 1, title: 'Post1'},
    {id: 2, title: 'Post2'},
    {id: 3, title: 'Post3'}
];

const server = http.createServer((req, res) => {
    const urlpath = req.url.split('/').filter(Boolean)
    console.log(urlpath)
    const basereq = '/' + urlpath.slice(0, 2).join('/')
    console.log(basereq)

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end()
        return
    }

    if (basereq === '/api/v1') {
        if (urlpath.length === 2) {
            if (req.method === 'GET') {
                res.writeHead(200, { 'content-type' : 'application/json'})
                res.end(JSON.stringify(posts))
            } else if (req.method === 'POST') {
                let body = ''
                req.on('data', (chunk) => {
                    body += chunk.toString()
                })
                req.on('end', () => {
                    let newpost
                    try {
                        newpost = JSON.parse(body)
                    } catch (err) {
                        // console.log(err)
                        res.writeHead(400, { 'content-type' : 'application/json'})
                        res.end(JSON.stringify({msg: 'err'}))
                    }

                    if (!newpost.title) {
                        res.writeHead(400, { 'content-type' : 'application/json'})
                        res.end(JSON.stringify({msg: 'err'}))
                    }

                    const postnew = {
                        id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
                        title: newpost.title
                    }
                    posts.push(postnew)
                    res.writeHead(201, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(postnew));
                })

            }
        } else if (urlpath.length === 3) {
        const id = parseInt(urlpath[2], 10)

        if (req.method === 'GET') {
                res.writeHead(200, { 'content-type' : 'application/json'})
                res.end(JSON.stringify(posts[id - 1]))
        } else if (req.method === 'PUT') {
            let body = ''
            req.on('data', (chunk) => {
                body += chunk.toString()
            })
            req.on('end', () => {
                let editpost
                
                try {
                    editpost = JSON.parse(body)
                } catch (err) {
                    // console.log(err)
                    res.writeHead(400, { 'content-type' : 'application/json'})
                    // res.end(JSON.stringify({msg: 'err'}))
                    return
                }
                posts[id - 1].title = editpost.title
                res.writeHead(200, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify(posts[id - 1]));
            })
        } else if (req.method === 'DELETE') {
            posts = posts.filter(post => post.id !== id)
            res.writeHead(200, { 'Content-Type': 'application/json' })
            res.end(JSON.stringify("Deleted", posts[id]))
        }
    } 

    }
})

const PORT = 5000

server.listen(PORT, () => {
    console.log("Server is listening")
})