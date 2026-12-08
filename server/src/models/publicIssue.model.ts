import pool from "../config/db.js";

export interface PublicIssueFilters {
  page: number;
  limit: number;
  category?: string;
  status?: string;
  search?: string;
}

const publicIssueSelect = `SELECT
  id,
  title,
  description,
  category,
  image_url,
  location_address,
  latitude,
  longitude,
  status,
  created_at,
  updated_at
FROM reportissues`;

export const getAllPublicIssues = async () => {
  const result = await pool.query(
    `${publicIssueSelect}
     WHERE status != 'rejected'
     ORDER BY created_at DESC`
  );

  return result.rows;
};

export const getFilteredPublicIssues = async (
  filters: PublicIssueFilters
) => {
  const { page, limit, category, status, search } = filters;
  const conditions = ["status != 'rejected'"];
  const values: string[] = [];

  if (category) {
    values.push(category);
    conditions.push(`category = $${values.length}`);
  }

  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    const searchParameter = `$${values.length}`;
    conditions.push(
      `(title ILIKE ${searchParameter}
        OR description ILIKE ${searchParameter}
        OR location_address ILIKE ${searchParameter})`
    );
  }

  const whereClause = `WHERE ${conditions.join(" AND ")}`;
  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM reportissues
     ${whereClause}`,
    values
  );
  const total = Number(countResult.rows[0].total);
  const paginatedValues = [...values, limit, (page - 1) * limit];
  const result = await pool.query(
    `${publicIssueSelect}
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${paginatedValues.length - 1}
     OFFSET $${paginatedValues.length}`,
    paginatedValues
  );

  return {
    issues: result.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getPublicIssueById = async (id: string) => {
  const result = await pool.query(
    `SELECT
      id,
      title,
      description,
      category,
      image_url,
      location_address,
      latitude,
      longitude,
      status,
      created_at,
      updated_at
    FROM reportissues
    WHERE id = $1
      AND status IS DISTINCT FROM 'rejected'
    LIMIT 1`,
    [id]
  );

  return result.rows[0] || null;
};
