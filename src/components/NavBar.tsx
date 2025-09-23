import { AppBar, Button, InputBase, Menu, MenuItem, Toolbar } from '@mui/material'
import { useEffect, useState } from 'react';
import type { CategoryType } from '../types';
import { getCategories } from '../services/productsService';
import { Link } from 'react-router-dom';


function capitalizeFirstLetter(str: string) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function Navbar(){
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);    
    const [categories, setCategories] = useState<CategoryType[]>([]);
    const open = Boolean(anchorEl);

    useEffect(() => {
        const getData = async function (){
            try{
                const list = await getCategories();
                setCategories(list);
            }
            catch(err){
                console.error("Error fetching categories",err);
            }
        }
        getData();
    },[])

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
    setAnchorEl(null);
    };

    return(
        <AppBar position='fixed' className='app-bar'>
            <Toolbar>
                {/* Home Button */}
                <Link to=""><Button variant='outlined'>Home</Button></Link>
                {/* Categories Button ----> display menu*/}
                <Button
                id='basic-button'
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup = "true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                >Categories</Button>
                {/* Menu displayed */}
                <Menu 
                id='basic-menu'
                anchorEl={anchorEl}
                open={open}
                slotProps={{
                    list:{
                    'aria-labelledby':'basic-button'
                    },
                }}
                onClose={handleClose}
                >
                {categories?.map(c => 
                    <MenuItem 
                        key={c.slug}
                        component={Link}
                        to={`${c.slug}`}
                        onClick={handleClose}
                    >{capitalizeFirstLetter(c.name)}</MenuItem>)}
                
                </Menu>
                <InputBase placeholder='Search for a product ...'/>
                <Button>Profile</Button>
                <Link to="/cart"><Button variant='outlined'>Cart</Button></Link>
            </Toolbar>
        </AppBar>
    );
}