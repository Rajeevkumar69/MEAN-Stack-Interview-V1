import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
     definition: {
          openapi: '3.0.0',
          info: {
               title: 'BE Project API Docs',
               version: '1.0.0',
               description: 'Swagger documentation for Node/Express APIs',
          },
          servers: [
               {
                    url: 'http://localhost:5500',
               },
          ],
     },
     apis: ['./routes/*.js'],   // It will scan ALL your route files
};

const swaggerSpec = swaggerJsdoc(options);

export default function swaggerDocs(app) {
     app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}