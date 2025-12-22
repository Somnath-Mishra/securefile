'use client';

import { useEffect } from 'react';

export default function ConsoleDisclaimer() {
  useEffect(() => {
    console.log(
      `%cNotice for Developers\n\n` +
      `Do not blindly trust websites with your data.\n\n` +
      `This application encrypts files entirely in your browser using the Web Crypto API.\n` +
      `No files are uploaded to any server.\n\n` +
      `Please review the source code(https://github.com/Somnath-Mishra/securefile) to verify the implementation.\n` +
      `Bug reports: https://github.com/Somnath-Mishra/securefile/issues\n` +
      `Suggestions and improvements: Pull Requests are welcome.`,
      'color:#0f172a;font-size:13px;line-height:1.6;'
    );
  }, []);

  return null;
}
