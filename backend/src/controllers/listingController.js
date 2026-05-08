import Listing from '../models/Listing.js';

export const createListing = async (req, res) => {
  try {
    const listing = await Listing.create({
      ...req.body,
      seller: req.user.id
    });
    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getListings = async (req, res) => {
  try {
    const listings = await Listing.find({ status: 'active' })
      .populate('seller', 'name rating avatar')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('seller', 'name rating avatar location');
    
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteListing = async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};