import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse, UploadApiErrorResponse } from 'cloudinary';
import * as streamifier from 'streamifier';

@Injectable()
export class CloudinaryService {
  constructor(@Inject('CLOUDINARY') private cloudinary: any) {}

  uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      // Validate file
      if (!file.mimetype.match(/^image\/(jpeg|png|webp)$/)) {
        return reject(new BadRequestException('Invalid file type. Only JPEG, PNG, and WebP are allowed.'));
      }

      const maxSize = 7 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        return reject(new BadRequestException('File is too large. Maximum size is 5MB.'));
      }

      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'athlete_repository/profiles',
          resource_type: 'image',
        },
        (error: UploadApiErrorResponse, result: UploadApiResponse) => {
          if (error) return reject(error);
          resolve(result);
        },
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }

  async deleteImage(publicId: string): Promise<any> {
    if (!publicId) return;
    try {
      return await cloudinary.uploader.destroy(publicId);
    } catch (error) {
      console.error('Failed to delete image from Cloudinary:', error);
      // We don't throw here to avoid blocking the user flow if delete fails
    }
  }
}
