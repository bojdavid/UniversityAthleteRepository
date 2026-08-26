import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse, UploadApiErrorResponse } from 'cloudinary';
import * as streamifier from 'streamifier';

@Injectable()
export class CloudinaryService {
  constructor(@Inject('CLOUDINARY') private cloudinary: any) {}

  uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      // Validate file (JPEG, PNG, WebP, HEIC/HEIF)
      const isValidMime = file.mimetype && file.mimetype.match(/^image\/(jpeg|jpg|png|webp|heic|heif|x-heic|x-heif)$/i);
      const isValidExt = file.originalname && file.originalname.match(/\.(jpe?g|png|webp|heic|heif)$/i);
      if (!isValidMime && !isValidExt) {
        return reject(new BadRequestException('Invalid file type. Only JPEG, PNG, WebP, and HEIC images are allowed.'));
      }

      const maxSize = 7 * 1024 * 1024; // 7MB
      if (file.size > maxSize) {
        return reject(new BadRequestException('File is too large. Maximum size is 7MB.'));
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
