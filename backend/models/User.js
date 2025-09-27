const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, phone, location, bio, skills, experience_years, current_position, company, linkedin_url, github_url, portfolio_url, created_at, updated_at FROM users WHERE id = $1 AND is_active = true',
      [id]
    );
    return result.rows[0];
  }

  static async create(userData) {
    const {
      email,
      password,
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    } = userData;

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const result = await pool.query(
      `INSERT INTO users (
        email, password_hash, first_name, last_name, phone, location, bio, 
        skills, experience_years, current_position, company, linkedin_url, 
        github_url, portfolio_url
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) 
      RETURNING id, email, first_name, last_name, phone, location, bio, 
        skills, experience_years, current_position, company, linkedin_url, 
        github_url, portfolio_url, created_at`,
      [
        email, passwordHash, firstName, lastName, phone, location, bio,
        skills || [], experienceYears || 0, currentPosition, company,
        linkedinUrl, githubUrl, portfolioUrl
      ]
    );

    return result.rows[0];
  }

  static async updateProfile(id, updateData) {
    const {
      firstName,
      lastName,
      phone,
      location,
      bio,
      skills,
      experienceYears,
      currentPosition,
      company,
      linkedinUrl,
      githubUrl,
      portfolioUrl
    } = updateData;

    const result = await pool.query(
      `UPDATE users SET 
        first_name = COALESCE($2, first_name),
        last_name = COALESCE($3, last_name),
        phone = COALESCE($4, phone),
        location = COALESCE($5, location),
        bio = COALESCE($6, bio),
        skills = COALESCE($7, skills),
        experience_years = COALESCE($8, experience_years),
        current_position = COALESCE($9, current_position),
        company = COALESCE($10, company),
        linkedin_url = COALESCE($11, linkedin_url),
        github_url = COALESCE($12, github_url),
        portfolio_url = COALESCE($13, portfolio_url)
      WHERE id = $1 AND is_active = true
      RETURNING id, email, first_name, last_name, phone, location, bio, 
        skills, experience_years, current_position, company, linkedin_url, 
        github_url, portfolio_url, updated_at`,
      [
        id, firstName, lastName, phone, location, bio, skills,
        experienceYears, currentPosition, company, linkedinUrl,
        githubUrl, portfolioUrl
      ]
    );

    return result.rows[0];
  }

  static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;
