"use client"

import React, { useState } from 'react';
import styles from './searchbar.module.scss';
import { Search } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLocationArrow,
  faDollarSign,
  faCalendar 
} from '@fortawesome/free-solid-svg-icons';

export default function Searchbar({ onSearch }) {
  const [location, setLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [dates, setDates] = useState('');
  const [editingField, setEditingField] = useState(null);

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ location, budgetRange, dates });
    }
  };

  const handleSubheadingClick = (fieldName, e) => {
    e.stopPropagation();
    setEditingField(fieldName);
  };

  const handleInputChange = (fieldName, value) => {
    if (fieldName === 'location') {
      setLocation(value);
    } else if (fieldName === 'budget') {
      setBudgetRange(value);
    } else if (fieldName === 'dates') {
      setDates(value);
    }
  };

  const handleInputBlur = () => {
    setEditingField(null);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      setEditingField(null);
    }
  };

  const handleLocationClick = () => {
    // Open location search/selector
    console.log('Open location search');
    // You can add a modal or dropdown here
  };

  const handleBudgetClick = () => {
    // Open budget range selector
    console.log('Open budget range selector');
    // You can add a modal or dropdown here
  };

  const handleDatesClick = () => {
    // Open calendar/date picker by setting editing mode
    setEditingField('dates');
  };

  const handleDatesSubheadingClick = (e) => {
    e.stopPropagation();
    setEditingField('dates');
  };

  return (
    <div className={styles.searchbar}>
      <div className={styles.searchFields}>
        <div className={styles.field} onClick={handleLocationClick}>
          <FontAwesomeIcon 
            icon={faLocationArrow} 
            className={styles.fieldIcon}
          />
          <div className={styles.fieldContent}>
            <div className={styles.fieldLabel}>Location</div>
            {editingField === 'location' ? (
              <input
                type="text"
                className={styles.fieldInput}
                value={location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                onBlur={handleInputBlur}
                onKeyDown={handleInputKeyDown}
                autoFocus
                placeholder="Where to?"
              />
            ) : (
              <div 
                className={styles.fieldSubheading}
                onClick={(e) => handleSubheadingClick('location', e)}
              >
                {location || 'Where to?'}
              </div>
            )}
          </div>
        </div>
        
        <div className={styles.field} onClick={handleBudgetClick}>
          <FontAwesomeIcon 
            icon={faDollarSign} 
            className={styles.fieldIcon}
          />
          <div className={styles.fieldContent}>
            <div className={styles.fieldLabel}>Budget Range</div>
            {editingField === 'budget' ? (
              <input
                type="text"
                className={styles.fieldInput}
                value={budgetRange}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                onBlur={handleInputBlur}
                onKeyDown={handleInputKeyDown}
                autoFocus
                placeholder="Budget range"
              />
            ) : (
              <div 
                className={styles.fieldSubheading}
                onClick={(e) => handleSubheadingClick('budget', e)}
              >
                {budgetRange || 'Budget range'}
              </div>
            )}
          </div>
        </div>
        
        <div className={styles.field} onClick={handleDatesClick}>
          <FontAwesomeIcon 
            icon={faCalendar} 
            className={styles.fieldIcon}
          />
          <div className={styles.fieldContent}>
            <div className={styles.fieldLabel}>Dates</div>
            {editingField === 'dates' ? (
              <input
                type="date"
                className={styles.fieldInput}
                value={dates}
                onChange={(e) => handleInputChange('dates', e.target.value)}
                onBlur={handleInputBlur}
                autoFocus
              />
            ) : (
              <div 
                className={styles.fieldSubheading}
                onClick={(e) => handleDatesSubheadingClick(e)}
              >
                {dates || 'Select dates'}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <button className={styles.searchButton} onClick={handleSearch}>
        <Search size={20} />
      </button>
    </div>
  );
}
