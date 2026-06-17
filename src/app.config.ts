export default defineAppConfig({
  pages: [
    'pages/styles/index',
    'pages/orders/index',
    'pages/production/index',
    'pages/delivery/index',
    'pages/mine/index',
    'pages/material-detail/index',
    'pages/product-detail/index',
    'pages/order-detail/index',
    'pages/schedule-detail/index',
    'pages/delivery-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#8B4513',
    navigationBarTitleText: '纸扎工坊',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#9B9B9B',
    selectedColor: '#8B4513',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/styles/index',
        text: '款式库'
      },
      {
        pagePath: 'pages/orders/index',
        text: '订单定制'
      },
      {
        pagePath: 'pages/production/index',
        text: '制作管理'
      },
      {
        pagePath: 'pages/delivery/index',
        text: '配送销售'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
