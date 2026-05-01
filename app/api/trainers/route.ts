import { NextRequest } from 'next/server';
import { TrainerService } from '@/lib/services/trainer.service';
import { trainerSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getTrainers(req: NextRequest) {
  try {
    const trainers = await TrainerService.listTrainers();
    return ApiResponse.success(trainers);
  } catch (error) {
    console.error('[v0] Get trainers error:', error);
    return ApiResponse.error('Failed to fetch trainers', 500);
  }
}

async function createTrainerHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const data = trainerSchema.parse(body);

    const trainer = await TrainerService.createTrainer(data);
    return ApiResponse.created(trainer);
  } catch (error) {
    console.error('[v0] Create trainer error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to create trainer', 500);
  }
}

export const GET = withAuth(getTrainers);
export const POST = withAuth(createTrainerHandler);
