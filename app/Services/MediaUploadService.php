<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class MediaUploadService
{
    /**
     * Store an uploaded file directly inside public/uploads/{folder} (no symlink required on shared hosting).
     */
    public function upload(UploadedFile $file, string $folder, ?string $replacePath = null, int $maxWidth = 1600): string
    {
        $safeFolder = trim(preg_replace('/[^a-zA-Z0-9_-]/', '', $folder) ?: 'misc', '/');
        $targetDir = public_path('uploads/' . $safeFolder);

        if (! File::exists($targetDir)) {
            File::makeDirectory($targetDir, 0755, true);
        }

        $extension = strtolower($file->getClientOriginalExtension() ?: $file->guessExtension() ?: 'bin');
        $filename = Str::uuid()->toString() . '.' . $extension;
        $fullPath = $targetDir . DIRECTORY_SEPARATOR . $filename;

        if ($extension === 'svg') {
            $sanitized = $this->sanitizeSvg((string) file_get_contents($file->getRealPath()));
            file_put_contents($fullPath, $sanitized);
        } elseif (in_array($extension, ['jpg', 'jpeg', 'png', 'webp'], true) && function_exists('imagecreatefromstring')) {
            if (! $this->saveOptimizedImage($file->getRealPath(), $fullPath, $extension, $maxWidth)) {
                $file->move($targetDir, $filename);
            }
        } else {
            $file->move($targetDir, $filename);
        }

        if ($replacePath) {
            $this->delete($replacePath);
        }

        return 'uploads/' . $safeFolder . '/' . $filename;
    }

    /**
     * Safely remove an uploaded file inside public/uploads/.
     */
    public function delete(?string $relativePath): void
    {
        if (! $relativePath || ! str_starts_with($relativePath, 'uploads/')) {
            return;
        }

        $baseDir = realpath(public_path('uploads'));
        $fullPath = realpath(public_path($relativePath));

        if ($baseDir && $fullPath && str_starts_with($fullPath, $baseDir) && File::isFile($fullPath)) {
            File::delete($fullPath);
        }
    }

    private function sanitizeSvg(string $content): string
    {
        $content = preg_replace('/<script\b[^>]*>(.*?)<\/script>/is', '', $content) ?? $content;
        $content = preg_replace('/\son[a-z]+\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $content) ?? $content;
        $content = preg_replace('/javascript\s*:/i', '', $content) ?? $content;

        return $content;
    }

    private function saveOptimizedImage(string $sourcePath, string $destPath, string $extension, int $maxWidth): bool
    {
        $raw = @file_get_contents($sourcePath);
        if ($raw === false) {
            return false;
        }

        $image = @imagecreatefromstring($raw);
        if (! $image) {
            return false;
        }

        $width = imagesx($image);
        $height = imagesy($image);

        $output = $image;
        if ($width > $maxWidth && $maxWidth > 0) {
            $newWidth = $maxWidth;
            $newHeight = (int) round(($height / $width) * $newWidth);
            $resized = imagecreatetruecolor($newWidth, $newHeight);

            if (in_array($extension, ['png', 'webp'], true)) {
                imagealphablending($resized, false);
                imagesavealpha($resized, true);
                $transparent = imagecolorallocatealpha($resized, 0, 0, 0, 127);
                imagefilledrectangle($resized, 0, 0, $newWidth, $newHeight, $transparent);
            }

            imagecopyresampled($resized, $image, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
            imagedestroy($image);
            $output = $resized;
        }

        $saved = match ($extension) {
            'jpg', 'jpeg' => imagejpeg($output, $destPath, 86),
            'png' => $this->savePng($output, $destPath),
            'webp' => function_exists('imagewebp') ? imagewebp($output, $destPath, 86) : false,
            default => false,
        };

        imagedestroy($output);

        return $saved;
    }

    private function savePng($image, string $destPath): bool
    {
        imagesavealpha($image, true);

        return imagepng($image, $destPath, 6);
    }
}
