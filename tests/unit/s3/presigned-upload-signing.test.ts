/**
 * アップロード用の署名付き URL が、サイズを署名に含めることのテスト。
 * 署名の中身は SDK が決めるので、SDK をモックせずに、実際に署名した URL で確かめる。
 */

import { describe, it, expect } from '@jest/globals';
import { S3Client } from '@aws-sdk/client-s3';
import { createPresignedUploadUrl } from '../../../src/s3/client.js';

const client = new S3Client({
  region: 'us-east-1',
  credentials: { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'test-secret' },
});

async function signedHeadersOf(contentLength?: number): Promise<string[]> {
  const url = await createPresignedUploadUrl(
    { bucketName: 'test-bucket', key: 'uploads/test-key.mp4', contentLength, expiresIn: 60 },
    client
  );

  return (new URL(url).searchParams.get('X-Amz-SignedHeaders') ?? '').split(';');
}

describe('createPresignedUploadUrl の署名', () => {
  it('contentLength を渡すと content-length が署名に含まれる', async () => {
    expect(await signedHeadersOf(1048576)).toContain('content-length');
  });

  it('contentLength が 0 でも content-length が署名に含まれる', async () => {
    expect(await signedHeadersOf(0)).toContain('content-length');
  });

  it('contentLength を省略すると content-length は署名に含まれない', async () => {
    expect(await signedHeadersOf()).not.toContain('content-length');
  });
});
