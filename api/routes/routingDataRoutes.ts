import { Hono } from 'hono';

import { addRoutingSingle, getCoois, getRouting } from '../controllers/countboardController';




const routingDataRouter = new Hono();

routingDataRouter.get('/', async (c) => {
  try {
    const materialId = c.req.query('materialId');
    const uploadedAt = c.req.query('uploadedAt') || null;
    const page = parseInt(c.req.query('page') || '1');

    const data = await getRouting(materialId, uploadedAt, page);
    return c.json(data);
  } catch (error) {
    return c.json({ error: (error as Error).message }, 500);
  }
});

routingDataRouter.post('/', async (c) => {
  try {
    const body = (await c.req.json()) as {
      scheduler: string
      material_id: string
      material_name: string
      ct: number
      cvt: number
    }

    if (!body.scheduler || !body.material_id || !body.material_name) {
      return c.json({ success: false, message: 'scheduler, material_id, and material_name are required' }, 400)
    }

    if (Number.isNaN(Number(body.ct)) || Number.isNaN(Number(body.cvt))) {
      return c.json({ success: false, message: 'ct and cvt must be numeric' }, 400)
    }

    const data = await addRoutingSingle({
      scheduler: body.scheduler,
      material_id: body.material_id,
      material_name: body.material_name,
      ct: Number(body.ct),
      cvt: Number(body.cvt),
    })

    return c.json({ success: true, message: 'Routing data created successfully', data: data?.[0] ?? null }, 201)
  } catch (error) {
    return c.json({ success: false, message: (error as Error).message }, 500)
  }
})


export default routingDataRouter;
