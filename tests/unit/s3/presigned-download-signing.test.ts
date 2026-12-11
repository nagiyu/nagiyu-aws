/**
 * ダウンロード用の署名付き URL が、保存名を URL に含めることのテスト。
 * クエリの形は SDK が決めるので、SDK をモックせずに、実際に署名した URL で確かめる。
 */

import { describe, it, expect } from '@jest/globals';
import { S3Client } from '@aws-sdk/client-s3';
import { createPresignedDownloadUrl } from '../../../src/s3/client.js';

const client = new S3Client({
  region: 'us-east-1',
  credentials: { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'test-secret' },
});

async function dispositionOf(fileName?: string): Promise<string | null> {
  const url = await createPresignedDownloadUrl(
    { bucketName: 'test-bucket', key: 'outputs/job-1/output.mp4', expiresIn: 60, fileName },
    client
  );

  return new URL(url).searchParams.get('response-content-disposition');
}

describe('createPresignedDownloadUrl の署名', () => {
  it('fileName を渡すと response-content-disposition が URL に含まれる', async () => {
    expect(await dispositionOf('動画.mp4')).toBe(
      'attachment; filename="__.mp4"; filename*=UTF-8\'\'%E5%8B%95%E7%94%BB.mp4'
    );
  });

  it('fileName を省略すると response-content-disposition は URL に含まれない', async () => {
    expect(await dispositionOf()).toBeNull();
  });
});
