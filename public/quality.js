export const modes=['Auto','Ringan','Penuh']
export function lowMemory({deviceMemory,userAgent}){
 return (deviceMemory>0&&deviceMemory<=2)||/smart[- ]?tv|hbbtv|web0s|webos|tizen|android.+\btv\b|googletv|aft\w+|netcast|viera|bravia|hisense/i.test(userAgent)
}
export function resolution(mode,limited){
 return mode==='Ringan'||(mode==='Auto'&&limited)?1280:1600
}
