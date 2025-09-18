import {GalleryFile} from '@app/features/gallery/domain/entities/GalleryEntities';
import {
  ApiGalleryCategoriesResponse,
  ApiGalleryFilesResponse,
} from '@app/features/gallery/data/models/apiGallery.ts';

const GalleryFilesMock: GalleryFile[] = [
  {
    uuid: '1',
    type: 'IMG',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/4d12bcbc-cab7-4ec1-8185-7d9bdb4d8d85/derivables/a1aeb82a-daad-4671-9ba1-1e0babc0762a/a48168bf-345d-4097-b4d6-ffecbd47ecd0.png',
  },
  {
    uuid: '2',
    type: 'VIDEO',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/09e01bdf-6de7-4ec7-aac0-9af1af13ff8b/derivables/53781cf2-7f5a-4c34-bc3c-83119495105c/a3bd6967-1376-4e6e-a322-66d825eed7dc.mp4',
  },
  {
    uuid: '4',
    type: 'IMG',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/f89ba673-f4d9-402d-b6af-af94cf553d7e/derivables/abb61d4b-5e2a-42d1-8b99-55a607e7ea2a/d77fe190-149b-48f2-a9ea-7a6a98565c78.jpg',
  },
  {
    uuid: '3',
    type: 'PDF',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/e82d4881-c74c-409f-a263-83953bbaa08a/messages/4746d0e3-6859-4788-ae47-5b6910f37962/4076c5aa-ebc8-4d60-b4c8-75a46e4dffeb.pdf',
  },
  {
    uuid: '5',
    type: 'IMG',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/27143362-c50e-4ccd-bbee-a515954088fb/derivables/510c2206-fcd3-4c09-bcb8-cfd0872fbe75/c285da72-d8a3-4912-af2a-6a09a31649f5.png',
  },
  {
    uuid: '6',
    type: 'IMG',
    content:
      'https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=',
  },
  {
    uuid: '7',
    type: 'IMG',
    content:
      'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/account/31513bec-7395-4684-9dba-c1581daa5716/gallery/7f6cb25c-34ed-4ecf-9ea8-0290bcc38567/category/product_service/7fd4452b-1bfe-4c0a-b6da-4adf4f9a3333.jpeg',
  },
];

export const GalleryCategoriesMock: ApiGalleryCategoriesResponse[] = [
  {name: 'Producto/Servicio', uuid: 'Producto/Servicio'},
  {name: 'Espacio', uuid: 'Espacio'},
  {name: 'Mi identidad', uuid: 'Mi identidad'},
];

export const ApiGalleryFilesMock: ApiGalleryFilesResponse = {
  results: GalleryFilesMock,
  total: 30,
  current_page: 1,
  has_next: true,
  has_previous: false,
  total_pages: 3,
};
