"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unload = exports.load = exports.methods = void 0;
const child_process_1 = require("child_process");
const net = require('net');
/**
 * @en Registration method for the main process of Extension
 * @zh 为扩展的主进程的注册方法
 */
const fs = require('fs');
exports.methods = {
    /**
     * @en A method that can be triggered by message
     * @zh 通过 message 触发的方法
     */
    showLog() {
        console.log('Hello World');
    },
};
function startNodeServer() {
    console.log(__dirname + '/server.js', `__dirname +'/server.js'`);
    const serverProcess = (0, child_process_1.spawn)('node', [__dirname + '/server.js']);
    // 监听子进程的输出
    serverProcess.stdout.on('data', async (data) => {
        // console.log(`stdout: ${data}`);
        let port = await Editor.Message.request('server', 'query-port');
        Editor.Network.get(`http://localhost:${port}/asset-db/refresh`);
    });
    serverProcess.stderr.on('data', (data) => {
        console.error(`stderr: ${data}`);
    });
    // 当子进程退出时的回调
    serverProcess.on('close', (code) => {
        // console.log(`子进程已退出，退出码 ${code}`);
    });
    return serverProcess;
}
async function checkPortAvailability(port) {
    return new Promise((resolve, reject) => {
        const server = net.createServer().listen(port, '127.0.0.1', () => {
            server.close(() => {
                resolve(true); // 端口可用
            });
        });
        server.on('error', (err) => {
            console.log(err);
            if (err.code === 'EADDRINUSE') {
                resolve(false); // 端口被占用
            }
            else {
                reject(err); // 其他错误
            }
        });
    });
}
/**
 * @en Method Triggered on Extension Startup
 * @zh 扩展启动时触发的方法
 */
function generate16BitRandom() {
    return Math.floor(Math.random() * (65536)); // 65536 = 2^16
}
let serverProcess = null;
async function load() {
    // function 
    let port = 7443;
    for (let index = 0; index < 20; index++) {
        let res = await checkPortAvailability(port);
        console.log(res);
        // console.log('端口是否占用')
        if (res) {
            break;
        }
        else {
            port -= 1;
        }
    }
    // console.log('准备开服务器')
    fs.writeFile(__dirname + '/config.json', JSON.stringify({ port }), (err) => {
        if (err) {
            // console.error('写入文件时出错:', err);
            return;
        }
        // console.log('数据已成功写入文件');
    });
    // let data = await Editor.Profile.getConfig('server');
    fs.writeFileSync(Editor.Project.path + '/cocosAutomaticRefreshConfig', JSON.stringify({ port }));
    serverProcess = startNodeServer();
}
exports.load = load;
/**
 * @en Method triggered when uninstalling the extension
 * @zh 卸载扩展时触发的方法
 */
function unload() {
    serverProcess === null || serverProcess === void 0 ? void 0 : serverProcess.kill();
}
exports.unload = unload;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uL3NvdXJjZS9tYWluLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLGlEQUFxRTtBQUNyRSxNQUFNLEdBQUcsR0FBRyxPQUFPLENBQUMsS0FBSyxDQUFDLENBQUM7QUFDM0I7OztHQUdHO0FBQ0gsTUFBTSxFQUFFLEdBQUcsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDO0FBQ1osUUFBQSxPQUFPLEdBQTRDO0lBQzVEOzs7T0FHRztJQUNILE9BQU87UUFDSCxPQUFPLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxDQUFDO0lBQy9CLENBQUM7Q0FDSixDQUFDO0FBR0YsU0FBUyxlQUFlO0lBRXBCLE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxHQUFFLFlBQVksRUFBQyx5QkFBeUIsQ0FBQyxDQUFBO0lBQzlELE1BQU0sYUFBYSxHQUFHLElBQUEscUJBQUssRUFBQyxNQUFNLEVBQUUsQ0FBQyxTQUFTLEdBQUUsWUFBWSxDQUFDLENBQUMsQ0FBQztJQUUvRCxXQUFXO0lBQ1gsYUFBYSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBQyxJQUFJLEVBQUUsRUFBRTtRQUM1QyxrQ0FBa0M7UUFDbEMsSUFBSSxJQUFJLEdBQUksTUFBTSxNQUFNLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsWUFBWSxDQUFDLENBQUE7UUFDaEUsTUFBTSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsb0JBQW9CLElBQUksbUJBQW1CLENBQUMsQ0FBQTtJQUNqRSxDQUFDLENBQUMsQ0FBQztJQUVILGFBQWEsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE1BQU0sRUFBRSxDQUFDLElBQUksRUFBRSxFQUFFO1FBQ3ZDLE9BQU8sQ0FBQyxLQUFLLENBQUMsV0FBVyxJQUFJLEVBQUUsQ0FBQyxDQUFDO0lBQ25DLENBQUMsQ0FBQyxDQUFDO0lBRUgsYUFBYTtJQUNiLGFBQWEsQ0FBQyxFQUFFLENBQUMsT0FBTyxFQUFFLENBQUMsSUFBSSxFQUFFLEVBQUU7UUFDakMscUNBQXFDO0lBQ3ZDLENBQUMsQ0FBQyxDQUFDO0lBQ0gsT0FBTyxhQUFhLENBQUM7QUFDdkIsQ0FBQztBQUVELEtBQUssVUFBVSxxQkFBcUIsQ0FBQyxJQUFTO0lBQzVDLE9BQU8sSUFBSSxPQUFPLENBQUMsQ0FBQyxPQUFPLEVBQUUsTUFBTSxFQUFFLEVBQUU7UUFDckMsTUFBTSxNQUFNLEdBQUcsR0FBRyxDQUFDLFlBQVksRUFBRSxDQUFDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLEdBQUcsRUFBRTtZQUMvRCxNQUFNLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRTtnQkFDaEIsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsT0FBTztZQUN4QixDQUFDLENBQUMsQ0FBQztRQUNMLENBQUMsQ0FBQyxDQUFDO1FBRUgsTUFBTSxDQUFDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxHQUFzQixFQUFFLEVBQUU7WUFDNUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQTtZQUNoQixJQUFJLEdBQUcsQ0FBQyxJQUFJLEtBQUssWUFBWSxFQUFFO2dCQUM3QixPQUFPLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxRQUFRO2FBQ3pCO2lCQUFNO2dCQUNMLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLE9BQU87YUFDckI7UUFDSCxDQUFDLENBQUMsQ0FBQztJQUNMLENBQUMsQ0FBQyxDQUFDO0FBQ0wsQ0FBQztBQUVIOzs7R0FHRztBQUNILFNBQVMsbUJBQW1CO0lBQ3hCLE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsZUFBZTtBQUMvRCxDQUFDO0FBQ0QsSUFBSSxhQUFhLEdBQTBDLElBQUksQ0FBQztBQUN4RCxLQUFLLFVBQVUsSUFBSTtJQUN2QixZQUFZO0lBQ1osSUFBSSxJQUFJLEdBQUcsSUFBSSxDQUFDO0lBQ2hCLEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxFQUFFLEVBQUUsS0FBSyxFQUFFLEVBQUU7UUFDckMsSUFBSSxHQUFHLEdBQUcsTUFBTSxxQkFBcUIsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUM1QyxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ2pCLHdCQUF3QjtRQUN4QixJQUFJLEdBQUcsRUFBRTtZQUNMLE1BQU07U0FDVDthQUFJO1lBQ0QsSUFBSSxJQUFFLENBQUMsQ0FBQztTQUNYO0tBQ0o7SUFDRCx3QkFBd0I7SUFDeEIsRUFBRSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEdBQUUsY0FBYyxFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsRUFBQyxJQUFJLEVBQUMsQ0FBQyxFQUFFLENBQUMsR0FBUSxFQUFFLEVBQUU7UUFDekUsSUFBSSxHQUFHLEVBQUU7WUFDTCxrQ0FBa0M7WUFDbEMsT0FBTztTQUNWO1FBQ0QsNEJBQTRCO0lBQ2hDLENBQUMsQ0FBQyxDQUFDO0lBRUgsdURBQXVEO0lBQ3ZELEVBQUUsQ0FBQyxhQUFhLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxJQUFJLEdBQUcsOEJBQThCLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLENBQUMsQ0FBQztJQUVqRyxhQUFhLEdBQUcsZUFBZSxFQUFFLENBQUE7QUFDckMsQ0FBQztBQTFCRCxvQkEwQkM7QUFFRDs7O0dBR0c7QUFDSCxTQUFnQixNQUFNO0lBQ2xCLGFBQWEsYUFBYixhQUFhLHVCQUFiLGFBQWEsQ0FBRSxJQUFJLEVBQUUsQ0FBQztBQUMxQixDQUFDO0FBRkQsd0JBRUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDaGlsZFByb2Nlc3NXaXRob3V0TnVsbFN0cmVhbXMsIHNwYXdufSBmcm9tIFwiY2hpbGRfcHJvY2Vzc1wiO1xuY29uc3QgbmV0ID0gcmVxdWlyZSgnbmV0Jyk7XG4vKipcbiAqIEBlbiBSZWdpc3RyYXRpb24gbWV0aG9kIGZvciB0aGUgbWFpbiBwcm9jZXNzIG9mIEV4dGVuc2lvblxuICogQHpoIOS4uuaJqeWxleeahOS4u+i/m+eoi+eahOazqOWGjOaWueazlVxuICovXG5jb25zdCBmcyA9IHJlcXVpcmUoJ2ZzJyk7XG5leHBvcnQgY29uc3QgbWV0aG9kczogeyBba2V5OiBzdHJpbmddOiAoLi4uYW55OiBhbnkpID0+IGFueSB9ID0ge1xuICAgIC8qKlxuICAgICAqIEBlbiBBIG1ldGhvZCB0aGF0IGNhbiBiZSB0cmlnZ2VyZWQgYnkgbWVzc2FnZVxuICAgICAqIEB6aCDpgJrov4cgbWVzc2FnZSDop6blj5HnmoTmlrnms5VcbiAgICAgKi9cbiAgICBzaG93TG9nKCkge1xuICAgICAgICBjb25zb2xlLmxvZygnSGVsbG8gV29ybGQnKTtcbiAgICB9LFxufTtcblxuXG5mdW5jdGlvbiBzdGFydE5vZGVTZXJ2ZXIoKSB7XG5cbiAgICBjb25zb2xlLmxvZyhfX2Rpcm5hbWUgKycvc2VydmVyLmpzJyxgX19kaXJuYW1lICsnL3NlcnZlci5qcydgKVxuICAgIGNvbnN0IHNlcnZlclByb2Nlc3MgPSBzcGF3bignbm9kZScsIFtfX2Rpcm5hbWUgKycvc2VydmVyLmpzJ10pO1xuICAgIFxuICAgIC8vIOebkeWQrOWtkOi/m+eoi+eahOi+k+WHulxuICAgIHNlcnZlclByb2Nlc3Muc3Rkb3V0Lm9uKCdkYXRhJywgYXN5bmMoZGF0YSkgPT4ge1xuICAgICAgLy8gY29uc29sZS5sb2coYHN0ZG91dDogJHtkYXRhfWApO1xuICAgICAgbGV0IHBvcnQgPSAgYXdhaXQgRWRpdG9yLk1lc3NhZ2UucmVxdWVzdCgnc2VydmVyJywgJ3F1ZXJ5LXBvcnQnKVxuICAgICAgRWRpdG9yLk5ldHdvcmsuZ2V0KGBodHRwOi8vbG9jYWxob3N0OiR7cG9ydH0vYXNzZXQtZGIvcmVmcmVzaGApXG4gICAgfSk7XG4gICAgXG4gICAgc2VydmVyUHJvY2Vzcy5zdGRlcnIub24oJ2RhdGEnLCAoZGF0YSkgPT4ge1xuICAgICAgY29uc29sZS5lcnJvcihgc3RkZXJyOiAke2RhdGF9YCk7XG4gICAgfSk7XG4gIFxuICAgIC8vIOW9k+WtkOi/m+eoi+mAgOWHuuaXtueahOWbnuiwg1xuICAgIHNlcnZlclByb2Nlc3Mub24oJ2Nsb3NlJywgKGNvZGUpID0+IHtcbiAgICAgIC8vIGNvbnNvbGUubG9nKGDlrZDov5vnqIvlt7LpgIDlh7rvvIzpgIDlh7rnoIEgJHtjb2RlfWApO1xuICAgIH0pO1xuICAgIHJldHVybiBzZXJ2ZXJQcm9jZXNzO1xuICB9XG4gIFxuICBhc3luYyBmdW5jdGlvbiBjaGVja1BvcnRBdmFpbGFiaWxpdHkocG9ydDogYW55KSB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIGNvbnN0IHNlcnZlciA9IG5ldC5jcmVhdGVTZXJ2ZXIoKS5saXN0ZW4ocG9ydCwgJzEyNy4wLjAuMScsICgpID0+IHtcbiAgICAgICAgc2VydmVyLmNsb3NlKCgpID0+IHtcbiAgICAgICAgICByZXNvbHZlKHRydWUpOyAvLyDnq6/lj6Plj6/nlKhcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgXG4gICAgICBzZXJ2ZXIub24oJ2Vycm9yJywgKGVycjogeyBjb2RlOiBzdHJpbmc7IH0pID0+IHtcbiAgICAgICAgY29uc29sZS5sb2coZXJyKVxuICAgICAgICBpZiAoZXJyLmNvZGUgPT09ICdFQUREUklOVVNFJykge1xuICAgICAgICAgIHJlc29sdmUoZmFsc2UpOyAvLyDnq6/lj6PooqvljaDnlKhcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZWplY3QoZXJyKTsgLy8g5YW25LuW6ZSZ6K+vXG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG4gIFxuLyoqXG4gKiBAZW4gTWV0aG9kIFRyaWdnZXJlZCBvbiBFeHRlbnNpb24gU3RhcnR1cFxuICogQHpoIOaJqeWxleWQr+WKqOaXtuinpuWPkeeahOaWueazlVxuICovXG5mdW5jdGlvbiBnZW5lcmF0ZTE2Qml0UmFuZG9tKCkge1xuICAgIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoNjU1MzYpKTsgLy8gNjU1MzYgPSAyXjE2XG59XG5sZXQgc2VydmVyUHJvY2VzczogQ2hpbGRQcm9jZXNzV2l0aG91dE51bGxTdHJlYW1zIHwgbnVsbCAgPW51bGw7XG5leHBvcnQgIGFzeW5jIGZ1bmN0aW9uIGxvYWQoKSB7XG4gICAgLy8gZnVuY3Rpb24gXG4gICAgbGV0IHBvcnQgPSA3NDQzO1xuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCAyMDsgaW5kZXgrKykge1xuICAgICAgICBsZXQgcmVzID0gYXdhaXQgY2hlY2tQb3J0QXZhaWxhYmlsaXR5KHBvcnQpO1xuICAgICAgICBjb25zb2xlLmxvZyhyZXMpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygn56uv5Y+j5piv5ZCm5Y2g55SoJylcbiAgICAgICAgaWYgKHJlcykge1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgcG9ydC09MTtcbiAgICAgICAgfVxuICAgIH1cbiAgICAvLyBjb25zb2xlLmxvZygn5YeG5aSH5byA5pyN5Yqh5ZmoJylcbiAgICBmcy53cml0ZUZpbGUoX19kaXJuYW1lICsnL2NvbmZpZy5qc29uJywgSlNPTi5zdHJpbmdpZnkoe3BvcnR9KSwgKGVycjogYW55KSA9PiB7XG4gICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUuZXJyb3IoJ+WGmeWFpeaWh+S7tuaXtuWHuumUmTonLCBlcnIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCfmlbDmja7lt7LmiJDlip/lhpnlhaXmlofku7YnKTtcbiAgICB9KTtcbiAgICBcbiAgICAvLyBsZXQgZGF0YSA9IGF3YWl0IEVkaXRvci5Qcm9maWxlLmdldENvbmZpZygnc2VydmVyJyk7XG4gICAgZnMud3JpdGVGaWxlU3luYyhFZGl0b3IuUHJvamVjdC5wYXRoICsgJy9jb2Nvc0F1dG9tYXRpY1JlZnJlc2hDb25maWcnLCBKU09OLnN0cmluZ2lmeSh7IHBvcnQgfSkpO1xuICAgIFxuICAgIHNlcnZlclByb2Nlc3MgPSBzdGFydE5vZGVTZXJ2ZXIoKVxufVxuXG4vKipcbiAqIEBlbiBNZXRob2QgdHJpZ2dlcmVkIHdoZW4gdW5pbnN0YWxsaW5nIHRoZSBleHRlbnNpb25cbiAqIEB6aCDljbjovb3mianlsZXml7bop6blj5HnmoTmlrnms5VcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVubG9hZCgpIHtcbiAgICBzZXJ2ZXJQcm9jZXNzPy5raWxsKCk7XG59XG4iXX0=