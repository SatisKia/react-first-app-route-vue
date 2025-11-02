import Vue from 'vue'
import VueRouter from 'vue-router'
import MyFunctionView from '../views/FunctionView.vue'
import MyNumberView from '../views/NumberView.vue'
import MyOptionView from '../views/OptionView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'root',
    component: MyNumberView
  },
  {
    path: '/number',
    name: 'number',
    component: MyNumberView
  },
  {
    path: '/function',
    name: 'function',
    component: MyFunctionView
  },
  {
    path: '/option/number',
    name: 'option-number',
    component: MyOptionView,
    props: { returnRoute: 'number' }
  },
  {
    path: '/option/function',
    name: 'option-function',
    component: MyOptionView,
    props: { returnRoute: 'function' }
  }
]

const router = new VueRouter({
  routes
})

export default router
