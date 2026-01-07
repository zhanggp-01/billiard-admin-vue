module.exports = {
	publicPath: process.env.NODE_ENV === 'production' ? '/commend' : '',
	outputDir: 'D:/微信小程序/f084 台球段位认证小程序/billiard_commend/src/main/resources/static/commend',
	devServer: {
		proxy: {
			'/commend': {
				//代理api
				target: 'http://127.0.0.1:8084', // 代理接口(注意只要域名就够了)
				changeOrigin: true, //是否跨域
				ws: true, // proxy websockets
				pathRewrite: { 
					//重写路径
					'^/commend': '' //代理路径 
				}
			} 
		}
	}, 
	//webpack配置
	configureWebpack: {
		//警告 webpack 的性能提示
		performance: {
			hints: 'warning',
			//入口起点的最大体积
			maxEntrypointSize: 50000000,
			//生成文件的最大体积
			maxAssetSize: 30000000,
			//只给出 js 文件的性能提示
			assetFilter: function (assetFilename) {
				return assetFilename.endsWith('.js');
			}
		}
	}
};
