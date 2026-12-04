// 프로젝트가 iCloud 동기화 폴더(데스크톱 등)에 있을 때, 다시 만들 수 있는 폴더는 동기화에서 뺀다.
// 동기화되면 iCloud가 파일을 클라우드로만 내려 두고(dataless), 빌드가 파일마다 다운로드를 기다리느라 멈춘다.
// macOS가 아니면(배포 CI 등) 아무것도 하지 않는다.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

if (process.platform === 'darwin') {
  for (const dir of ['node_modules', '.astro', 'dist']) {
    mkdirSync(dir, { recursive: true });
    try {
      execFileSync('xattr', ['-w', 'com.apple.fileprovider.ignore#P', '1', dir]);
    } catch {
      console.warn(`iCloud 제외 표시를 못 붙였습니다: ${dir}`);
    }
  }
}
