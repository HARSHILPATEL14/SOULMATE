import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  rating: { type: Number, required: true },
  date: { type: String, required: true },
  comment: { type: String, required: true },
  verified: { type: Boolean, required: true },
});

const specSchema = mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
});

const colorVariantSchema = mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true },
  image: { type: String, required: true },
});

const offerSchema = mongoose.Schema({
  type: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  code: { type: String },
});

const emiOptionSchema = mongoose.Schema({
  provider: { type: String, required: true },
  monthly: { type: Number, required: true },
  months: { type: Number, required: true },
  noCost: { type: Boolean, required: true },
});

const sellerInfoSchema = mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, required: true },
  responseRate: { type: String, required: true },
  followers: { type: String, required: true },
  positiveFeedback: { type: Number, required: true },
});

const ratingBreakdownSchema = mongoose.Schema({
  stars5: { type: Number, required: true },
  stars4: { type: Number, required: true },
  stars3: { type: Number, required: true },
  stars2: { type: Number, required: true },
  stars1: { type: Number, required: true },
});

const questionAnswerSchema = mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  askedBy: { type: String, required: true },
  date: { type: String, required: true },
  helpful: { type: Number, required: true },
});

const sizeChartEntrySchema = mongoose.Schema({
  uk: { type: Number, required: true },
  us: { type: Number, required: true },
  eu: { type: Number, required: true },
  cm: { type: Number, required: true },
});

const manufacturerInfoSchema = mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  country: { type: String, required: true },
  packerAddress: { type: String, required: true },
  customerCare: { type: String, required: true },
});

const productSchema = mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    image: { type: String, required: true },
    images: [{ type: String, required: true }],
    hasAR: { type: Boolean, required: true },
    category: { type: String, required: true },
    color: { type: String, required: true },
    rating: { type: Number, required: true },
    reviews: { type: Number, required: true },
    model: { type: String },
    description: { type: String, required: true },
    longDescription: { type: String, required: true },
    tag: { type: String },
    returnDays: { type: Number, required: true },
    returnPolicy: { type: String, required: true },
    deliveryDays: { type: String, required: true },
    shipsFrom: { type: String, required: true },
    specs: [specSchema],
    customerReviews: [reviewSchema],
    sizes: [{ type: Number, required: true }],
    highlights: [{ type: String, required: true }],
    colorVariants: [colorVariantSchema],
    offers: [offerSchema],
    emiOptions: [emiOptionSchema],
    seller: { type: sellerInfoSchema, required: true },
    warranty: { type: String, required: true },
    careInstructions: [{ type: String, required: true }],
    manufacturerInfo: { type: manufacturerInfoSchema, required: true },
    ratingBreakdown: { type: ratingBreakdownSchema, required: true },
    questionAnswers: [questionAnswerSchema],
    stockStatus: { type: String, required: true },
    sizeChartCM: [sizeChartEntrySchema],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;
