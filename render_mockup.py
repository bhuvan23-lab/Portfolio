import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

WIDTH = 1280
HEIGHT = 720

# Create base canvas with deep dark obsidian background matching portfolio (#0a0505)
base = Image.new("RGBA", (WIDTH, HEIGHT), (10, 6, 8, 255))

# 1. Subtle Ambient Background Grid & Glows
bg_layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
bg_draw = ImageDraw.Draw(bg_layer)

grid_step = 28
for x in range(0, WIDTH, grid_step):
    bg_draw.line([(x, 0), (x, HEIGHT)], fill=(255, 255, 255, 8), width=1)
for y in range(0, HEIGHT, grid_step):
    bg_draw.line([(0, y), (WIDTH, y)], fill=(255, 255, 255, 8), width=1)

# Ambient Radial Spotlights
bg_draw.ellipse([(WIDTH//2 - 420, HEIGHT//2 - 270), (WIDTH//2 + 420, HEIGHT//2 + 270)], fill=(201, 60, 60, 50))
bg_draw.ellipse([(WIDTH - 260, -40), (WIDTH + 140, 360)], fill=(255, 77, 77, 28))
bg_draw.ellipse([(-140, HEIGHT - 320), (320, HEIGHT + 140)], fill=(201, 60, 60, 28))

bg_glow = bg_layer.filter(ImageFilter.GaussianBlur(80))
img = Image.alpha_composite(base, bg_layer)
img = Image.alpha_composite(img, bg_glow)

# Helper for alpha blended shapes
def draw_glass_rect(target, bbox, radius, fill_color, border_color=None, border_width=1):
    overlay = Image.new("RGBA", target.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rounded_rectangle(bbox, radius=radius, fill=fill_color, outline=border_color, width=border_width)
    return Image.alpha_composite(target, overlay)

# Fonts
def get_font(size, bold=False, mono=False, emoji=False):
    if emoji:
        return ImageFont.truetype("C:/Windows/Fonts/seguiemj.ttf", size)
    if mono:
        return ImageFont.truetype("C:/Windows/Fonts/consola.ttf", size)
    if bold:
        return ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", size)
    return ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", size)

font_title_large = get_font(31, bold=True)
font_title = get_font(21, bold=True)
font_sub = get_font(13.5, bold=False)
font_nav = get_font(13.5, bold=False)
font_nav_bold = get_font(13.5, bold=True)
font_stat_num = get_font(36, bold=True, mono=True)
font_stat_label = get_font(14, bold=True)
font_stat_sub = get_font(11, bold=False)
font_btn = get_font(14.5, bold=True)
font_badge = get_font(10.5, bold=True)
font_footer = get_font(11, bold=False, mono=True)
font_emoji_large = get_font(34, emoji=True)
font_emoji_med = get_font(24, emoji=True)
font_emoji_small = get_font(16, emoji=True)

# 2. Top Navigation Bar
NAV_H = 64
img = draw_glass_rect(img, [(0, 0), (WIDTH, NAV_H)], radius=0, fill_color=(20, 12, 14, 245), border_color=(201, 60, 60, 90), border_width=1)

# Nav glow line
nav_line_layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
nld = ImageDraw.Draw(nav_line_layer)
nld.line([(0, NAV_H), (WIDTH, NAV_H)], fill=(255, 80, 80, 50), width=1)
img = Image.alpha_composite(img, nav_line_layer)

# Nav Brand
img = draw_glass_rect(img, [(44, 14), (80, 50)], radius=8, fill_color=(195, 45, 45, 255), border_color=(255, 120, 120, 180), border_width=1)

# Nav Text layer
text_layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
td = ImageDraw.Draw(text_layer)

td.text((50, 19), "🏫", font=font_emoji_small, fill=(255, 255, 255, 255))
td.text((92, 19), "School Portal", font=font_title, fill=(255, 255, 255, 255))

# Sub badge
badge_x = 248
badge_w = 175
img = draw_glass_rect(img, [(badge_x, 21), (badge_x + badge_w, 43)], radius=11, fill_color=(201, 60, 60, 45), border_color=(201, 60, 60, 140), border_width=1)

# User pill box on right
user_pill_box = [(WIDTH - 530, 16), (WIDTH - 380, 48)]
img = draw_glass_rect(img, user_pill_box, radius=16, fill_color=(255, 255, 255, 16), border_color=(255, 255, 255, 35), border_width=1)

# Logout button
logout_box = [(WIDTH - 82, 16), (WIDTH - 18, 48)]
img = draw_glass_rect(img, logout_box, radius=8, fill_color=(239, 68, 68, 35), border_color=(239, 68, 68, 120), border_width=1)

# Text for Nav
td.text((badge_x + 13, 24), "MID-DAY MEAL SYSTEM", font=font_badge, fill=(255, 140, 140, 255))
td.text((WIDTH - 516, 23), "👤", font=get_font(13, emoji=True), fill=(255, 255, 255, 255))
td.text((WIDTH - 492, 22), "1234567890", font=font_nav_bold, fill=(255, 180, 180, 255))
td.text((WIDTH - 355, 22), "Home", font=font_nav_bold, fill=(255, 95, 95, 255))
td.text((WIDTH - 295, 22), "Information", font=font_nav, fill=(215, 220, 230, 255))
td.text((WIDTH - 195, 22), "Change Password", font=font_nav, fill=(215, 220, 230, 255))
td.text((WIDTH - 72, 22), "Logout", font=font_nav_bold, fill=(252, 165, 165, 255))


# 3. Central Dashboard Card
card_w = 880
card_h = 515
card_x = (WIDTH - card_w) // 2
card_y = NAV_H + ((HEIGHT - NAV_H - card_h) // 2)

# Card Shadow Layer
card_shadow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
cs_draw = ImageDraw.Draw(card_shadow)
cs_draw.rounded_rectangle([(card_x - 6, card_y - 4), (card_x + card_w + 6, card_y + card_h + 12)], radius=28, fill=(201, 60, 60, 45))
cs_draw.rounded_rectangle([(card_x, card_y + 12), (card_x + card_w, card_y + card_h + 36)], radius=26, fill=(0, 0, 0, 220))
card_shadow = card_shadow.filter(ImageFilter.GaussianBlur(32))
img = Image.alpha_composite(img, card_shadow)

# Card body
img = draw_glass_rect(img, [(card_x, card_y), (card_x + card_w, card_y + card_h)], radius=26, fill_color=(20, 13, 15, 245), border_color=(201, 60, 60, 95), border_width=1)

# Card Inner Top Line
top_glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
tgd = ImageDraw.Draw(top_glow)
tgd.line([(card_x + 90, card_y + 1), (card_x + card_w - 90, card_y + 1)], fill=(255, 110, 110, 180), width=2)
img = Image.alpha_composite(img, top_glow)

# Central Icon Badge (Graduation Cap)
icon_size = 70
icon_x = card_x + (card_w - icon_size) // 2
icon_y = card_y + 28
img = draw_glass_rect(img, [(icon_x, icon_y), (icon_x + icon_size, icon_y + icon_size)], radius=20, fill_color=(38, 18, 22, 255), border_color=(201, 60, 60, 150), border_width=1)
td.text((icon_x + 15, icon_y + 13), "🎓", font=font_emoji_large, fill=(255, 255, 255, 255))

# Header Texts
title_text = "Welcome to the School Portal"
title_bbox = td.textbbox((0, 0), title_text, font=font_title_large)
title_w = title_bbox[2] - title_bbox[0]
td.text((card_x + (card_w - title_w) // 2, icon_y + icon_size + 14), title_text, font=font_title_large, fill=(255, 255, 255, 255))

sub_text = "This is your main dashboard. Access features and information from the navigation bar above or use the quick links below."
sub_bbox = td.textbbox((0, 0), sub_text, font=font_sub)
sub_w = sub_bbox[2] - sub_bbox[0]
td.text((card_x + (card_w - sub_w) // 2, icon_y + icon_size + 58), sub_text, font=font_sub, fill=(160, 165, 175, 255))


# 4. Quick Stat Cards (3 Cards)
stat_w = 246
stat_h = 136
stat_gap = 22
total_stats_w = (3 * stat_w) + (2 * stat_gap)
stat_start_x = card_x + (card_w - total_stats_w) // 2
stat_y = card_y + 200

stats_data = [
    {"num": "5", "label": "Users", "sub": "● Active Accounts", "is_icon": False},
    {"num": "3", "label": "Classes", "sub": "● Enrolled Sections", "is_icon": False},
    {"num": "📦", "label": "Inventory", "sub": "● Meal Stocks In-Track", "is_icon": True},
]

for idx, st in enumerate(stats_data):
    sx = stat_start_x + idx * (stat_w + stat_gap)
    img = draw_glass_rect(img, [(sx, stat_y), (sx + stat_w, stat_y + stat_h)], radius=16, fill_color=(29, 17, 20, 255), border_color=(201, 60, 60, 80), border_width=1)
    
    # Top highlight line
    hl = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    hld = ImageDraw.Draw(hl)
    hld.line([(sx + 35, stat_y + 1), (sx + stat_w - 35, stat_y + 1)], fill=(255, 95, 95, 140), width=1)
    img = Image.alpha_composite(img, hl)
    
    if st["is_icon"]:
        td.text((sx + (stat_w - 28) // 2, stat_y + 16), st["num"], font=font_emoji_med, fill=(255, 255, 255, 255))
    else:
        num_bbox = td.textbbox((0, 0), st["num"], font=font_stat_num)
        nw = num_bbox[2] - num_bbox[0]
        td.text((sx + (stat_w - nw) // 2, stat_y + 14), st["num"], font=font_stat_num, fill=(255, 82, 82, 255))
    
    lbl_bbox = td.textbbox((0, 0), st["label"], font=font_stat_label)
    lw = lbl_bbox[2] - lbl_bbox[0]
    td.text((sx + (stat_w - lw) // 2, stat_y + 64), st["label"], font=font_stat_label, fill=(235, 240, 250, 255))
    
    sub_bbox = td.textbbox((0, 0), st["sub"], font=font_stat_sub)
    sw = sub_bbox[2] - sub_bbox[0]
    td.text((sx + (stat_w - sw) // 2, stat_y + 98), st["sub"], font=font_stat_sub, fill=(74, 222, 128, 255))


# 5. Action Buttons (Primary & Secondary)
btn_y = stat_y + stat_h + 26
btn1_w = 265
btn1_h = 50
btn2_w = 205
btn2_h = 50
btn_gap = 18
total_btn_w = btn1_w + btn2_w + btn_gap
btn1_x = card_x + (card_w - total_btn_w) // 2
btn2_x = btn1_x + btn1_w + btn_gap

# Button 1: Inventory Management (Crimson Theme Glow)
img = draw_glass_rect(img, [(btn1_x, btn_y), (btn1_x + btn1_w, btn_y + btn1_h)], radius=14, fill_color=(195, 45, 45, 255), border_color=(255, 125, 125, 160), border_width=1)
td.text((btn1_x + 22, btn_y + 14), "📦", font=font_emoji_small, fill=(255, 255, 255, 255))
td.text((btn1_x + 50, btn_y + 15), "Inventory Management", font=font_btn, fill=(255, 255, 255, 255))

# Button 2: Daily Meal Logs (Sleek Glassmorphic dark button)
img = draw_glass_rect(img, [(btn2_x, btn_y), (btn2_x + btn2_w, btn_y + btn2_h)], radius=14, fill_color=(35, 22, 25, 255), border_color=(201, 60, 60, 90), border_width=1)
td.text((btn2_x + 22, btn_y + 14), "📊", font=font_emoji_small, fill=(255, 255, 255, 255))
td.text((btn2_x + 50, btn_y + 15), "Daily Meal Logs", font=font_btn, fill=(230, 235, 245, 255))


# 6. Status Footer inside Card
foot_y = card_y + card_h - 40
fl = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
fld = ImageDraw.Draw(fl)
fld.line([(card_x + 40, foot_y), (card_x + card_w - 40, foot_y)], fill=(255, 255, 255, 25), width=1)
fld.ellipse([(card_x + 45, foot_y + 14), (card_x + 52, foot_y + 21)], fill=(34, 197, 94, 255))
img = Image.alpha_composite(img, fl)

td.text((card_x + 60, foot_y + 11), "PHP & MySQL Database Synchronized", font=font_footer, fill=(160, 165, 175, 255))

right_foot = "Mid-Day Meal Automated Tracking System v2.0"
rf_bbox = td.textbbox((0, 0), right_foot, font=font_footer)
rf_w = rf_bbox[2] - rf_bbox[0]
td.text((card_x + card_w - 45 - rf_w, foot_y + 11), right_foot, font=font_footer, fill=(140, 145, 155, 255))

# Final alpha composite of all texts
img = Image.alpha_composite(img, text_layer)

# Save output images
output_png = r"c:\Users\SAMSUNG\Desktop\project\bhuvan-portfolio-nextjs\public\images\project\project2.png"
output_jpg = r"c:\Users\SAMSUNG\Desktop\project\bhuvan-portfolio-nextjs\public\images\project\project2.jpg"

img.convert("RGB").save(output_png, "PNG", quality=98)
img.convert("RGB").save(output_jpg, "JPEG", quality=98)

print("Successfully generated pixel-perfect theme-matching mockup image!")
