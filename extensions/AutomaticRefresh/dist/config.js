"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Config {
    // 私有构造函数，防止外部实例化
    constructor() {
        this.config = {
            port: 7440
        };
        console.log('Creating singleton instance...');
    }
    // 静态方法用于获取单例实例
    static getInstance() {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }
    getPort() {
        return this.config.port;
    }
    setPort(number) {
        console.log('number:', number);
        this.config.port = number;
    }
}
Config.instance = null;
let config = Config.getInstance();
exports.default = config;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vc291cmNlL2NvbmZpZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUFBLE1BQU0sTUFBTTtJQUtSLGlCQUFpQjtJQUNqQjtRQUpBLFdBQU0sR0FBRTtZQUNKLElBQUksRUFBQyxJQUFJO1NBQ1osQ0FBQTtRQUdHLE9BQU8sQ0FBQyxHQUFHLENBQUMsZ0NBQWdDLENBQUMsQ0FBQztJQUNsRCxDQUFDO0lBQ0QsZUFBZTtJQUNSLE1BQU0sQ0FBQyxXQUFXO1FBQ3JCLElBQUksQ0FBQyxNQUFNLENBQUMsUUFBUSxFQUFFO1lBQ2xCLE1BQU0sQ0FBQyxRQUFRLEdBQUcsSUFBSSxNQUFNLEVBQUUsQ0FBQztTQUNsQztRQUNELE9BQU8sTUFBTSxDQUFDLFFBQVEsQ0FBQztJQUMzQixDQUFDO0lBQ0QsT0FBTztRQUNILE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUE7SUFDM0IsQ0FBQztJQUNELE9BQU8sQ0FBRSxNQUFhO1FBQ2xCLE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxFQUFFLE1BQU0sQ0FBQyxDQUFBO1FBQzlCLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxHQUFHLE1BQU0sQ0FBQztJQUM5QixDQUFDOztBQXJCYyxlQUFRLEdBQWtCLElBQUksQ0FBQztBQXVCbEQsSUFBSSxNQUFNLEdBQUcsTUFBTSxDQUFDLFdBQVcsRUFBRSxDQUFDO0FBQ2xDLGtCQUFlLE1BQU0sQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImNsYXNzIENvbmZpZyB7XG4gICAgcHJpdmF0ZSBzdGF0aWMgaW5zdGFuY2U6IENvbmZpZyB8IG51bGwgPSBudWxsO1xuICAgIGNvbmZpZyA9e1xuICAgICAgICBwb3J0Ojc0NDBcbiAgICB9XG4gICAgLy8g56eB5pyJ5p6E6YCg5Ye95pWw77yM6Ziy5q2i5aSW6YOo5a6e5L6L5YyWXG4gICAgcHJpdmF0ZSBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgY29uc29sZS5sb2coJ0NyZWF0aW5nIHNpbmdsZXRvbiBpbnN0YW5jZS4uLicpO1xuICAgIH1cbiAgICAvLyDpnZnmgIHmlrnms5XnlKjkuo7ojrflj5bljZXkvovlrp7kvotcbiAgICBwdWJsaWMgc3RhdGljIGdldEluc3RhbmNlKCk6IENvbmZpZyB7XG4gICAgICAgIGlmICghQ29uZmlnLmluc3RhbmNlKSB7XG4gICAgICAgICAgICBDb25maWcuaW5zdGFuY2UgPSBuZXcgQ29uZmlnKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIENvbmZpZy5pbnN0YW5jZTtcbiAgICB9XG4gICAgZ2V0UG9ydCAoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmNvbmZpZy5wb3J0XG4gICAgfVxuICAgIHNldFBvcnQgKG51bWJlcjpudW1iZXIpIHtcbiAgICAgICAgY29uc29sZS5sb2coJ251bWJlcjonLCBudW1iZXIpXG4gICAgICAgIHRoaXMuY29uZmlnLnBvcnQgPSBudW1iZXI7XG4gICAgfVxufVxubGV0IGNvbmZpZyA9IENvbmZpZy5nZXRJbnN0YW5jZSgpO1xuZXhwb3J0IGRlZmF1bHQgY29uZmlnOyJdfQ==