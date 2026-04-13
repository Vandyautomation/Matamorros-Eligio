import { Hono } from 'hono';

import { addCooisSingle, getCoois, getCooisComplete } from '../controllers/countboardController';




const cooisDataRouter = new Hono();

cooisDataRouter.get('/', async (c) => {
  try {
    const poName = c.req.query('poName');
    const uploadedAt = c.req.query('uploadedAt') || null;
    const page = parseInt(c.req.query('page') || '1');
    const data = await getCooisComplete(poName, uploadedAt, page);
    return c.json(data);
  } catch (error) {
    return c.json({ error: (error as Error).message }, 500);
  }
});

cooisDataRouter.post('/', async (c) => {
  try {
    const body = (await c.req.json()) as {
      po_name: string
      so_name?: string
      op_no?: string
      type?: string
      material_id: string
      material_name: string
      required_qty: number
      produced_qty: number
      scrap_qty?: number
    }

    if (!body.po_name || !body.material_id || !body.material_name) {
      return c.json({ success: false, message: 'po_name, material_id, and material_name are required' }, 400)
    }

    if (
      Number.isNaN(Number(body.required_qty)) ||
      Number.isNaN(Number(body.produced_qty)) ||
      (body.scrap_qty !== undefined && Number.isNaN(Number(body.scrap_qty)))
    ) {
      return c.json({ success: false, message: 'required_qty, produced_qty, and scrap_qty must be numeric' }, 400)
    }

    const data = await addCooisSingle({
      po_name: body.po_name,
      so_name: body.so_name || '',
      op_no: body.op_no || '',
      type: body.type || '',
      material_id: body.material_id,
      material_name: body.material_name,
      required_qty: Number(body.required_qty),
      produced_qty: Number(body.produced_qty),
      scrap_qty: Number(body.scrap_qty ?? 0),
    })

    return c.json({ success: true, message: 'COOIS data created successfully', data: data?.[0] ?? null }, 201)
  } catch (error) {
    return c.json({ success: false, message: (error as Error).message }, 500)
  }
})


export default cooisDataRouter;
