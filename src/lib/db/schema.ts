import { pgTable, text, serial, integer, boolean, timestamp, varchar } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Users table
export const users = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name'),
  email: text('email').notNull().unique(),
  emailVerified: timestamp('emailVerified'),
  image: text('image'),
  username: text('username').unique(),
  bio: text('bio'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
  likes: many(likes),
  comments: many(comments),
}))

// Posts table
export const posts = pgTable('post', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  imageUrl: text('image_url').notNull(),
  topText: text('top_text'),
  bottomText: text('bottom_text'),
  fontSize: integer('font_size').default(32),
  textColor: text('text_color').default('#FFFFFF'),
  strokeColor: text('stroke_color').default('#000000'),
  strokeWidth: integer('stroke_width').default(2),
  likesCount: integer('likes_count').default(0),
  commentsCount: integer('comments_count').default(0),
  sharesCount: integer('shares_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
})

export const postsRelations = relations(posts, ({ one, many }) => ({
  user: one(users, {
    fields: [posts.userId],
    references: [users.id],
  }),
  likes: many(likes),
  comments: many(comments),
}))

// Likes table
export const likes = pgTable('like', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  postId: integer('post_id').notNull().references(() => posts.id),
  createdAt: timestamp('created_at').defaultNow(),
})

export const likesRelations = relations(likes, ({ one }) => ({
  user: one(users, {
    fields: [likes.userId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [likes.postId],
    references: [posts.id],
  }),
}))

// Comments table
export const comments = pgTable('comment', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  postId: integer('post_id').notNull().references(() => posts.id),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const commentsRelations = relations(comments, ({ one }) => ({
  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id],
  }),
}))

// Sessions & accounts for NextAuth
export const accounts = pgTable('account', {
  userId: text('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  provider: text('provider').notNull(),
  providerAccountId: text('providerAccountId').notNull(),
  refresh_token: text('refresh_token'),
  access_token: text('access_token'),
  expires_at: integer('expires_at'),
  token_type: text('token_type'),
  scope: text('scope'),
  id_token: text('id_token'),
  session_state: text('session_state'),
})

export const sessions = pgTable('session', {
  sessionToken: text('sessionToken').primaryKey(),
  userId: text('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  expires: timestamp('expires').notNull(),
})

export const verificationTokens = pgTable('verificationToken', {
  identifier: text('identifier').notNull(),
  token: text('token').notNull(),
  expires: timestamp('expires').notNull(),
})
