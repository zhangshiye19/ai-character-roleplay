import { NextResponse } from 'next/server';
import { testDatabaseConnection, getDatabaseInfo } from '@/lib/db-test';

export async function GET() {
  try {
    const isConnected = await testDatabaseConnection();

    if (!isConnected) {
      return NextResponse.json(
        {
          success: false,
          message: '数据库连接失败',
          error: '无法连接到数据库',
        },
        { status: 500 }
      );
    }

    const dbInfo = await getDatabaseInfo();

    return NextResponse.json({
      success: true,
      message: '数据库连接成功',
      data: dbInfo,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('数据库测试失败:', error);
    return NextResponse.json(
      {
        success: false,
        message: '数据库测试失败',
        error: error instanceof Error ? error.message : '未知错误',
      },
      { status: 500 }
    );
  }
}
