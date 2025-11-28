const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let posts = [
    {id: 1, title: 'Post1'},
    {id: 2, title: 'Post2'},
    {id: 3, title: 'Post3'}];
    
app.get('/api/v1', (req, res) => {
    res.json(posts);
});

app.get('/api/v1/:id', (req, res) => {
    const id = parseInt(req.params.id);
    res.json(posts.filter((post) => post.id === id));
});

app.post('/api/v1', (req, res) => {
    const newpost = {
        id: posts.length + 1,
        title: req.body.title
    };

    if (!newpost.title){
        res.status(400).json({msg: "error ur side"});
    }

    posts.push(newpost);
    res.status(201).json(posts);
});

app.delete('/api/v1/:id', async (req, res) => {
    const { id } = req.params;
    const delid = parseInt(id);
    const del = posts.findIndex(post => post.id === delid);
    if (!del) {
        res.status(400).json({msg: 'not correct'});
    }
    const delpost = posts.splice(del, 1)[0];
    res.status(203).json({msg: "del success", id: del.id});
});

app.put('/api/v1/:id', (req, res) => {
    const { id } = req.params;
    const putid = parseInt(id, 10);
    const { title } = req.body;
    const postindex = posts.findIndex(post => post.id === putid);
    posts[postindex].title = title;
    res.status(201).json(posts[postindex]);
})

app.listen(8000, () => console.log('server is running 8000'));
