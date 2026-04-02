const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

router.get('/', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});
    res.json({ success: true, profile });
  } catch (err) { res.status(500).json({ success: false, error: err.message }); }
});

router.put('/photo', async (req, res) => {
  try {
    const { photo } = req.body;
    if (!photo) return res.status(400).json({ success: false, error: 'No photo provided' });
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    profile.photo = photo;
    await profile.save();
    res.json({ success: true, message: 'Photo updated!' });
  } catch (err) { res.status(500).json({ success: false, error: err.message }); }
});

router.put('/', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    Object.assign(profile, req.body);
    await profile.save();
    res.json({ success: true, message: 'Profile updated!', profile });
  } catch (err) { res.status(500).json({ success: false, error: err.message }); }
});

router.delete('/photo', async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ success: false, error: 'Not found' });
    profile.photo = null;
    await profile.save();
    res.json({ success: true, message: 'Photo removed!' });
  } catch (err) { res.status(500).json({ success: false, error: err.message }); }
});

module.exports = router;
