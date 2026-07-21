import Overview from './pages/overview.vue'
import Create from './pages/create.vue'
import Edit from './pages/edit.vue'
import order from './pages/order.vue'

export default [
  { path: '/', component: Overview },
  { path: '/create', component: Create },
  { path: '/edit/:id', component: Edit },
  { path: '/order', component: order }
]