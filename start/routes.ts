/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const PagesController = () => import('#controllers/pages_controller')
const ContactController = () => import('#controllers/contact_controller')

import router from '@adonisjs/core/services/router'
import { contactThrottle } from '#start/limiter'

router.group(() => {
  router.get('/', [PagesController, 'home']).as('home')

  router.get('/parcours', [PagesController, 'experience']).as('experience')

  // -----------------------------------------------------------------
  router.get('/projets', [PagesController, 'projects']).as('projects')

  router.get('/projets/x-clone', [PagesController, 'xClone']).as('projects.xClone')

  router.get('/projets/king-mayo', [PagesController, 'kingMayo']).as('projects.kingMayo')

  router
    .get('/projets/orange-max-data', [PagesController, 'orangeMaxData'])
    .as('projects.orangeMaxData')

  router
    .get('/projets/cabane-ugc-agency', [PagesController, 'cabaneUgcAgency'])
    .as('projects.cabaneUgcAgency')

  // -----------------------------------------------------------------
  router.get('/contact', [PagesController, 'contact']).as('contact')

  router.get('/confidentialite', [PagesController, 'privacy']).as('privacy')
})

router.post('/contact', [ContactController, 'submit']).use(contactThrottle).as('contact.submit')
