/* 주소가 /trip/ 으로 바뀌어 옛 서비스워커는 스스로 물러난다. 저장본은 새 주소와 함께 쓰는 공간이라 지우지 않는다 */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.registration.unregister())});
