/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

const CommentsController = () => import('#controllers/comments_controller')
const CommentsControllerTwo = () => import('#controllers/comments_twos_controller')

// router.post('/login', [CommentsController, 'store'])

router.post('/comments', [CommentsController, 'store'])
router.get('/comments', [CommentsController, 'index'])

router.post('/commentsTwo', [CommentsControllerTwo, 'store'])
router.get('/commentsTwo', [CommentsControllerTwo, 'index'])
