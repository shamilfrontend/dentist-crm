const Post = require('../models/post.model')

module.exports.getAll = async (req, res) => {
  try {
    // вытащили и базы все посты
    const posts = await Post.find()
    // отдаем на фронт
    res.status(200).json(posts)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.create = async (req, res) => {
  const newPost = new Post({
    imageUrl: req.body.imageUrl,
    title: req.body.title,
    text: req.body.text
  })

  try {
    await newPost.save()
    res.status(201).json(newPost)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.getById = async (req, res) => {
  try {
    // eslint-disable-next-line handle-callback-err
    await Post.findById(req.params.id).exec((error, post) => {
      console.log('post', post)
      res.status(200).json(post)
    })
  } catch (e) {
    res.status(500).json(e)
  }
}
